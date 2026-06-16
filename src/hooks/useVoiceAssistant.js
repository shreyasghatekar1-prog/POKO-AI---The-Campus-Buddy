import { useState, useEffect, useRef, useCallback } from 'react';
import { speak, stopSpeaking } from '../utils/speak';

/**
 * Voice assistant hook with TEST MODE for debugging speech recognition.
 * 
 * TEST MODE: bypasses wake word entirely, just listens continuously
 * and displays every transcript on screen. No API calls.
 * 
 * NORMAL MODE: listens for wake word, then captures query, calls API.
 */
export function useVoiceAssistant() {
  // ─── Core state ───
  const [state, setState] = useState('idle'); // 'idle' | 'listening' | 'processing' | 'speaking'
  const [isEnabled, setIsEnabled] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState(null);

  // ─── Debug state ───
  const [debugMode, setDebugMode] = useState(false);
  const [testMode, setTestMode] = useState(false); // Normal mode by default (test mode available via debug panel)
  const [debugLog, setDebugLog] = useState([]);
  const [micPermission, setMicPermission] = useState('unknown');
  const [recognitionStatus, setRecognitionStatus] = useState('stopped');
  const [lastTranscript, setLastTranscript] = useState('');
  const [wakeWordDetected, setWakeWordDetected] = useState(false);
  const [recognitionErrorDetail, setRecognitionErrorDetail] = useState('');

  // ─── Refs ───
  const isEnabledRef = useRef(false);
  const stateRef = useRef('idle');
  const testModeRef = useRef(false);
  const ttsTimeoutRef = useRef(null); // safety timeout for Chrome TTS onend bug
  const recognitionRef = useRef(null); // single recognition instance used everywhere
  const silenceTimeoutRef = useRef(null);
  const restartTimeoutRef = useRef(null);
  const queryPhaseRef = useRef(false); // true when capturing user query after wake word
  const intentionalStopRef = useRef(false); // true when we deliberately stop recognition

  // ─── Debug logger ───
  const addLog = useCallback((msg) => {
    const timestamp = new Date().toLocaleTimeString();
    const entry = `[${timestamp}] ${msg}`;
    console.log(`[PokoVoice] ${msg}`);
    setDebugLog(prev => [...prev.slice(-49), entry]); // keep last 50 entries
  }, []);

  // ─── Sync refs ───
  useEffect(() => { isEnabledRef.current = isEnabled; }, [isEnabled]);
  useEffect(() => { stateRef.current = state; }, [state]);
  useEffect(() => { testModeRef.current = testMode; }, [testMode]);

  // ─── Check browser support on mount ───
  useEffect(() => {
    const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SR) {
      setIsSupported(false);
      setError('Speech Recognition not supported in this browser. Use Chrome, Edge, or Safari.');
      addLog('BROWSER CHECK: SpeechRecognition API NOT found');
    } else {
      addLog('BROWSER CHECK: SpeechRecognition API found ✓');
    }
  }, []);

  // ─── Check microphone permission on mount ───
  useEffect(() => {
    async function checkMicPermission() {
      try {
        if (navigator.permissions) {
          const result = await navigator.permissions.query({ name: 'microphone' });
          setMicPermission(result.state); // 'granted' | 'prompt' | 'denied'
          addLog(`MIC PERMISSION CHECK: ${result.state}`);
          result.onchange = () => {
            setMicPermission(result.state);
            addLog(`MIC PERMISSION CHANGED: ${result.state}`);
          };
        } else {
          setMicPermission('unknown (permissions API unavailable)');
          addLog('MIC PERMISSION CHECK: navigator.permissions not available');
        }
      } catch (e) {
        setMicPermission('error checking');
        addLog(`MIC PERMISSION CHECK ERROR: ${e.message}`);
      }
    }
    checkMicPermission();
  }, []);

  // ─── Toggle ON/OFF handler ───
  useEffect(() => {
    if (!isSupported) return;

    if (isEnabled) {
      setError(null);
      setWakeWordDetected(false);
      setRecognitionErrorDetail('');
      addLog('=== ASSISTANT ENABLED ===');
      startListening();
    } else {
      addLog('=== ASSISTANT DISABLED ===');
      cleanup();
      setState('idle');
      stateRef.current = 'idle';
      setTranscript('');
      setRecognitionStatus('stopped');
    }
  }, [isEnabled]);

  // ─── Cleanup on unmount ───
  useEffect(() => {
    return () => { cleanup(); };
  }, []);

  // ─── Cleanup everything ───
  const cleanup = () => {
    stopSpeaking();
    queryPhaseRef.current = false;
    intentionalStopRef.current = true; // mark that this stop is intentional

    if (ttsTimeoutRef.current) {
      clearTimeout(ttsTimeoutRef.current);
      ttsTimeoutRef.current = null;
    }
    if (restartTimeoutRef.current) {
      clearTimeout(restartTimeoutRef.current);
      restartTimeoutRef.current = null;
    }
    if (silenceTimeoutRef.current) {
      clearTimeout(silenceTimeoutRef.current);
      silenceTimeoutRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onstart = null;
        recognitionRef.current.onresult = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onspeechstart = null;
        recognitionRef.current.onspeechend = null;
        recognitionRef.current.onaudiostart = null;
        recognitionRef.current.onaudioend = null;
        recognitionRef.current.abort();
      } catch (e) {
        // ignore
      }
      recognitionRef.current = null;
    }
  };

  // ═══════════════════════════════════════════════════════
  // CORE: Start a single SpeechRecognition instance
  // In TEST MODE: continuous, shows all transcripts, no wake word
  // In NORMAL MODE: continuous, checks for wake word
  // ═══════════════════════════════════════════════════════
  const startListening = async () => {
    if (!isEnabledRef.current) return;

    // Clean up any existing instance first
    cleanup();

    // ─── STEP 1: Request microphone permission explicitly ───
    // SpeechRecognition.start() silently hangs if mic permission is 'prompt'.
    // By calling getUserMedia first, we force the browser to show the permission
    // dialog and resolve it before we start recognition.
    try {
      addLog('Requesting microphone permission via getUserMedia...');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // Got permission — immediately release the stream (SpeechRecognition uses its own)
      stream.getTracks().forEach(track => track.stop());
      setMicPermission('granted');
      addLog('MIC PERMISSION GRANTED ✓');
    } catch (err) {
      addLog(`MIC PERMISSION DENIED: ${err.message}`);
      setMicPermission('denied');
      setError('Microphone access denied. Please allow microphone in browser settings and try again.');
      setIsEnabled(false);
      isEnabledRef.current = false;
      setRecognitionStatus('error');
      return;
    }

    // ─── STEP 2: Bail out if user toggled off during the permission prompt ───
    if (!isEnabledRef.current) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      addLog('ERROR: SpeechRecognition constructor not available');
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.maxAlternatives = 1;

    addLog(`Creating recognition instance (testMode=${testModeRef.current}, continuous=true, interimResults=true)`);

    // ─── onstart ───
    recognition.onaudiostart = () => {
      addLog('EVENT: onaudiostart - microphone is capturing audio');
    };

    recognition.onspeechstart = () => {
      addLog('EVENT: onspeechstart - speech detected in audio');
    };

    recognition.onspeechend = () => {
      addLog('EVENT: onspeechend - speech stopped in audio');
    };

    recognition.onaudioend = () => {
      addLog('EVENT: onaudioend - microphone stopped capturing');
    };

    recognition.onstart = () => {
      addLog('RECOGNITION STARTED ✓');
      setRecognitionStatus('running');
      setRecognitionErrorDetail('');
      intentionalStopRef.current = false; // recognition is now active, reset flag

      if (testModeRef.current) {
        setState('listening');
        stateRef.current = 'listening';
        setTranscript('(Test Mode) Speak anything...');
      } else if (!queryPhaseRef.current) {
        setState('idle');
        stateRef.current = 'idle';
        setTranscript('');
      }
    };

    // ─── onresult ───
    recognition.onresult = (event) => {
      let interim = '';
      let final = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const t = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          final += t;
        } else {
          interim += t;
        }
      }

      const displayText = final || interim;
      addLog(`TRANSCRIPT: "${displayText}" (final=${!!final}, interim=${!!interim})`);
      setLastTranscript(displayText);

      // ─── TEST MODE: just display, nothing else ───
      if (testModeRef.current) {
        setTranscript(displayText || '(waiting for speech...)');
        return;
      }

      // ─── NORMAL MODE: query phase ───
      if (queryPhaseRef.current) {
        setTranscript(displayText || 'Listening...');
        // If we got a final result, process it
        if (final) {
          const query = final.trim();
          if (query) {
            addLog(`QUERY CAPTURED: "${query}"`);
            queryPhaseRef.current = false;
            // Stop recognition before processing
            recognition.onend = null;
            recognition.abort();
            recognitionRef.current = null;
            setRecognitionStatus('stopped');
            processQuery(query);
          }
        }
        return;
      }

      // ─── NORMAL MODE: wake word detection ───
      const textToCheck = (final || interim).toLowerCase().replace(/[.,!?;:]/g, '').trim();
      const hasWakeWord = /\b(hey\s*poko|hay\s*poko|poko)\b/i.test(textToCheck);

      if (hasWakeWord) {
        addLog('WAKE WORD DETECTED ✓');
        setWakeWordDetected(true);

        // Check for inline query (words after "poko")
        const match = textToCheck.match(/(?:hey\s*poko|hay\s*poko|poko)\s+(.+)/i);
        const inlineQuery = match ? match[1].trim() : '';

        if (inlineQuery) {
          addLog(`INLINE QUERY: "${inlineQuery}"`);
          recognition.onend = null;
          recognition.abort();
          recognitionRef.current = null;
          setRecognitionStatus('stopped');
          processQuery(inlineQuery);
        } else {
          // Transition to query phase
          addLog('Transitioning to query capture phase...');
          queryPhaseRef.current = true;
          setState('listening');
          stateRef.current = 'listening';
          setTranscript('Listening...');

          // Set timeout for query phase
          if (silenceTimeoutRef.current) clearTimeout(silenceTimeoutRef.current);
          silenceTimeoutRef.current = setTimeout(() => {
            if (queryPhaseRef.current) {
              addLog('QUERY TIMEOUT: No speech captured after wake word');
              queryPhaseRef.current = false;
              setTranscript('I did not catch that.');
              setState('idle');
              stateRef.current = 'idle';
            }
          }, 7000);
        }
      }
    };

    // ─── onerror ───
    recognition.onerror = (event) => {
      const errMsg = `RECOGNITION ERROR: ${event.error} (message: ${event.message || 'none'})`;
      addLog(errMsg);
      setRecognitionErrorDetail(event.error);

      if (event.error === 'not-allowed') {
        setError('Microphone access denied. Please allow microphone permissions in browser settings.');
        setMicPermission('denied');
        setIsEnabled(false);
        isEnabledRef.current = false;
        setRecognitionStatus('error');
      } else if (event.error === 'no-speech') {
        addLog('No speech detected by browser - will auto-restart');
        // Don't set error, this is normal
      } else if (event.error === 'network') {
        addLog('Network error - speech recognition service unavailable');
        setError('Network error with speech recognition service.');
      } else if (event.error === 'aborted') {
        addLog('Recognition was aborted (intentional=' + intentionalStopRef.current + ')');
      }
    };

    // ─── onend ───
    recognition.onend = () => {
      addLog('RECOGNITION ENDED (intentional=' + intentionalStopRef.current + ')');
      setRecognitionStatus('stopped');
      recognitionRef.current = null;

      // Only auto-restart if this was NOT an intentional stop (cleanup/abort)
      if (intentionalStopRef.current) {
        addLog('Skipping auto-restart (intentional stop)');
        intentionalStopRef.current = false;
        return;
      }

      // Auto-restart if still enabled and recognition ended unexpectedly
      if (isEnabledRef.current) {
        addLog('Auto-restarting recognition in 500ms...');
        restartTimeoutRef.current = setTimeout(() => {
          if (isEnabledRef.current) {
            addLog('Restarting recognition now');
            startListening();
          }
        }, 500);
      }
    };

    // ─── Actually start ───
    try {
      recognition.start();
      addLog('recognition.start() called');
    } catch (e) {
      addLog(`FAILED to start recognition: ${e.message}`);
      setRecognitionStatus('error');
      setRecognitionErrorDetail(e.message);
    }
  };

  // ═══════════════════════════════════════════════════════
  // Process query via API
  // ═══════════════════════════════════════════════════════
  const processQuery = async (queryText) => {
    setState('processing');
    stateRef.current = 'processing';
    setTranscript(`Thinking about: "${queryText}"`);
    addLog(`Sending to Gemini: "${queryText}"`);
    addLog(`API REQUEST SENT → POST /chat { message: "${queryText}" }`);

    try {
      const response = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: queryText }),
      });

      if (!response.ok) {
        const errorBody = await response.text().catch(() => 'no body');
        throw new Error(`API returned ${response.status}: ${errorBody}`);
      }

      const data = await response.json();
      const answer = data.response;
      addLog(`Response received from Gemini (${answer ? answer.length : 0} chars)`);
      addLog('API RESPONSE RECEIVED ✓');

      if (!answer || !answer.trim()) {
        addLog('WARNING: Empty response from Gemini');
        setError('Gemini returned an empty response.');
        setTranscript('(Empty response)');
        setState('idle');
        stateRef.current = 'idle';
        restartTimeoutRef.current = setTimeout(() => {
          if (isEnabledRef.current) startListening();
        }, 2000);
        return;
      }

      setTranscript(answer);
      speakResponse(answer);
    } catch (err) {
      addLog(`API ERROR: ${err.message}`);
      setError(`Backend error: ${err.message}`);
      setState('idle');
      stateRef.current = 'idle';

      // Restart listening after error
      restartTimeoutRef.current = setTimeout(() => {
        if (isEnabledRef.current) startListening();
      }, 2000);
    }
  };

  // ═══════════════════════════════════════════════════════
  // TTS: speak response, stop recognition during playback
  // ═══════════════════════════════════════════════════════
  const speakResponse = (text) => {
    cleanup(); // stop recognition to prevent hearing own voice
    setState('speaking');
    stateRef.current = 'speaking';
    addLog('Speech started — speaking Gemini response aloud');
    addLog('SPEECH SYNTHESIS STARTED');

    let hasEnded = false;
    const handleSpeechEnd = () => {
      if (hasEnded) return; // prevent double-fire
      hasEnded = true;
      if (ttsTimeoutRef.current) {
        clearTimeout(ttsTimeoutRef.current);
        ttsTimeoutRef.current = null;
      }
      addLog('Speech ended — returning to listening');
      addLog('SPEECH SYNTHESIS ENDED');
      if (isEnabledRef.current) {
        addLog('Recognition restarted after speech');
        startListening(); // go back to listening
      } else {
        setState('idle');
        stateRef.current = 'idle';
      }
    };

    speak(
      text,
      () => { addLog('TTS onstart fired'); },
      handleSpeechEnd
    );

    // Chrome bug: onend never fires for long utterances (>15s).
    // Safety timeout: if onend hasn't fired after 60s, force recovery.
    ttsTimeoutRef.current = setTimeout(() => {
      if (!hasEnded) {
        addLog('WARNING: TTS safety timeout triggered (onend never fired). Forcing recovery.');
        stopSpeaking();
        handleSpeechEnd();
      }
    }, 60000);
  };

  // ═══════════════════════════════════════════════════════
  // Manual listen (orb click) - skip wake word, go to query
  // ═══════════════════════════════════════════════════════
  const triggerManualListen = () => {
    if (!isSupported) return;
    addLog('MANUAL LISTEN triggered (orb click)');
    setError(null);
    setIsEnabled(true);
    isEnabledRef.current = true;
    testModeRef.current = false;
    setTestMode(false);

    cleanup();
    queryPhaseRef.current = true;
    setState('listening');
    stateRef.current = 'listening';
    setTranscript('Listening...');

    // Start recognition in query capture mode
    startListening();
  };

  const toggleAssistant = () => {
    setIsEnabled(prev => {
      const newVal = !prev;
      isEnabledRef.current = newVal;
      addLog(`TOGGLE: ${newVal ? 'ON' : 'OFF'}`);
      return newVal;
    });
  };

  const toggleTestMode = () => {
    setTestMode(prev => {
      const newVal = !prev;
      testModeRef.current = newVal;
      addLog(`TEST MODE: ${newVal ? 'ON' : 'OFF'}`);
      // Restart if currently enabled
      if (isEnabledRef.current) {
        queryPhaseRef.current = false;
        cleanup();
        setTimeout(() => {
          if (isEnabledRef.current) startListening();
        }, 300);
      }
      return newVal;
    });
  };

  const toggleDebugMode = () => {
    setDebugMode(prev => !prev);
  };

  const clearDebugLog = () => {
    setDebugLog([]);
  };

  return {
    // Core
    state,
    isEnabled,
    isSupported,
    transcript,
    error,
    toggleAssistant,
    triggerManualListen,
    cleanupSpeech: cleanup,

    // Debug
    debugMode,
    toggleDebugMode,
    testMode,
    toggleTestMode,
    debugLog,
    clearDebugLog,
    micPermission,
    recognitionStatus,
    lastTranscript,
    wakeWordDetected,
    recognitionErrorDetail,
  };
}
