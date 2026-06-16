import { useState, useEffect, useRef } from 'react';
import { speak, stopSpeaking } from '../utils/speak';

export function useVoiceAssistant() {
  const [state, setState] = useState('idle'); // 'idle' | 'listening' | 'processing' | 'speaking'
  const [isEnabled, setIsEnabled] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState(null);

  // Use refs to access active states inside async callbacks without stale closures
  const isEnabledRef = useRef(isEnabled);
  const stateRef = useRef(state);
  
  const wakeWordRecRef = useRef(null);
  const queryRecRef = useRef(null);
  const silenceTimeoutRef = useRef(null);
  const wakeWordTimeoutRef = useRef(null);

  // Sync refs with state
  useEffect(() => {
    isEnabledRef.current = isEnabled;
  }, [isEnabled]);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      cleanupSpeech();
    };
  }, []);

  // Check browser compatibility on mount
  useEffect(() => {
    const SpeechRecognition =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (!SpeechRecognition) {
      setIsSupported(false);
      setError('Speech Recognition is not supported in this browser. Please try Chrome, Edge, or Safari.');
    }
  }, []);

  // Monitor toggle changes to start/stop the wake word listening loop
  useEffect(() => {
    if (!isSupported) return;

    if (isEnabled) {
      setError(null);
      startWakeWordListening();
    } else {
      cleanupSpeech();
      setState('idle');
      stateRef.current = 'idle';
      setTranscript('');
    }
  }, [isEnabled]);

  const cleanupSpeech = () => {
    stopSpeaking();
    
    if (wakeWordTimeoutRef.current) {
      clearTimeout(wakeWordTimeoutRef.current);
      wakeWordTimeoutRef.current = null;
    }

    if (silenceTimeoutRef.current) {
      clearTimeout(silenceTimeoutRef.current);
      silenceTimeoutRef.current = null;
    }

    if (wakeWordRecRef.current) {
      try {
        wakeWordRecRef.current.onend = null;
        wakeWordRecRef.current.onerror = null;
        wakeWordRecRef.current.stop();
      } catch (e) {
        console.error('Error stopping wake word recognition:', e);
      }
      wakeWordRecRef.current = null;
    }

    if (queryRecRef.current) {
      try {
        queryRecRef.current.onend = null;
        queryRecRef.current.onerror = null;
        queryRecRef.current.stop();
      } catch (e) {
        console.error('Error stopping query recognition:', e);
      }
      queryRecRef.current = null;
    }
  };

  // 1. WAKE WORD LISTENING
  const startWakeWordListening = () => {
    if (!isEnabledRef.current) return;
    cleanupSpeech();
    setState('idle');
    stateRef.current = 'idle'; // Synchronous state ref update

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    wakeWordRecRef.current = recognition;

    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      console.log('Listening for wake word "Hey Poko"...');
    };

    recognition.onresult = (event) => {
      const resultIndex = event.resultIndex;
      const speechText = event.results[resultIndex][0].transcript.trim().toLowerCase();
      console.log('Heard speech:', speechText);

      // Check if text contains "hey poko" or variations like "poko", "hay poko"
      if (speechText.includes('hey poko') || speechText.includes('poko') || speechText.includes('hay poko')) {
        console.log('Wake word triggered!');
        // Trigger query listening state
        triggerQueryListening();
      }
    };

    recognition.onerror = (event) => {
      console.error('Wake word recognition error:', event.error);
      if (event.error === 'not-allowed') {
        setError('Microphone access denied. Please allow microphone permissions.');
        setIsEnabled(false);
        isEnabledRef.current = false;
      }
    };

    recognition.onend = () => {
      // Keep listening if enabled and in idle state
      if (isEnabledRef.current && stateRef.current === 'idle') {
        wakeWordTimeoutRef.current = setTimeout(() => {
          if (isEnabledRef.current && stateRef.current === 'idle') {
            try {
              recognition.start();
            } catch (e) {
              console.error('Error restarting wake word listening:', e);
            }
          }
        }, 300);
      }
    };

    try {
      recognition.start();
    } catch (e) {
      console.error('Failed to start wake word recognition:', e);
    }
  };

  // 2. QUERY CAPTURE PHASE
  const triggerQueryListening = () => {
    cleanupSpeech();
    setState('listening');
    stateRef.current = 'listening'; // Synchronous state ref update
    setTranscript('Listening...');

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    queryRecRef.current = recognition;

    recognition.continuous = false; // Single utterance, stops on silence
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    let finalQueryText = '';

    recognition.onstart = () => {
      console.log('Query capture started. Speak now...');
      // Backup timeout in case of voice hanging
      resetSilenceTimeout(() => {
        recognition.stop();
      }, 7000);
    };

    recognition.onresult = (event) => {
      resetSilenceTimeout(() => {
        recognition.stop();
      }, 3000);

      let interimTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalQueryText += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }
      setTranscript(finalQueryText || interimTranscript || 'Listening...');
    };

    recognition.onerror = (event) => {
      console.error('Query capture error:', event.error);
      if (event.error === 'no-speech') {
        setTranscript('No speech detected.');
      }
    };

    recognition.onend = () => {
      const query = finalQueryText.trim();
      if (query) {
        processQuery(query);
      } else {
        setTranscript('I did not catch that.');
        wakeWordTimeoutRef.current = setTimeout(() => {
          if (isEnabledRef.current) {
            startWakeWordListening();
          }
        }, 1500);
      }
    };

    try {
      recognition.start();
    } catch (e) {
      console.error('Failed to start query recognition:', e);
      startWakeWordListening();
    }
  };

  const resetSilenceTimeout = (callback, duration) => {
    if (silenceTimeoutRef.current) {
      clearTimeout(silenceTimeoutRef.current);
    }
    silenceTimeoutRef.current = setTimeout(callback, duration);
  };

  // 3. API CALL & PROCESSING
  const processQuery = async (queryText) => {
    setState('processing');
    stateRef.current = 'processing'; // Synchronous state ref update
    setTranscript(`Analyzing: "${queryText}"`);

    try {
      const response = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: queryText }),
      });

      if (!response.ok) {
        throw new Error('API server returned an error');
      }

      const data = await response.json();
      const answer = data.response;
      
      setTranscript(answer);
      playVoiceOutput(answer);
    } catch (err) {
      console.error('Error fetching chat response:', err);
      setError('Failed to reach backend server. Make sure FastAPI server is running.');
      setState('idle');
      stateRef.current = 'idle';
      wakeWordTimeoutRef.current = setTimeout(() => {
        if (isEnabledRef.current) {
          startWakeWordListening();
        }
      }, 3000);
    }
  };

  // 4. TTS SPEAKING PHASE (preventing infinite loops)
  const playVoiceOutput = (textToSpeak) => {
    cleanupSpeech(); // Stop all speech recognition to prevent feedback loop
    setState('speaking');
    stateRef.current = 'speaking'; // Synchronous state ref update

    speak(
      textToSpeak,
      () => {
        console.log('TTS playing starts. Speech recognition is suspended.');
      },
      () => {
        console.log('TTS playing ends. Re-enabling wake word listening.');
        if (isEnabledRef.current) {
          startWakeWordListening();
        } else {
          setState('idle');
          stateRef.current = 'idle';
        }
      }
    );
  };

  // Helper trigger to start listening manually (e.g. on clicking the Orb)
  const triggerManualListen = () => {
    if (!isSupported) return;
    setError(null);
    setIsEnabled(true);
    isEnabledRef.current = true; // Synchronous state ref update
    triggerQueryListening();
  };

  const toggleAssistant = () => {
    setIsEnabled((prev) => {
      const newVal = !prev;
      isEnabledRef.current = newVal; // Synchronous state ref update
      return newVal;
    });
  };

  return {
    state,
    isEnabled,
    isSupported,
    transcript,
    error,
    toggleAssistant,
    triggerManualListen,
    cleanupSpeech,
  };
}
