/**
 * Converts text into spoken audio using the browser's native SpeechSynthesis API.
 * 
 * @param {string} text - The response text from Poko AI to be spoken.
 * @param {function} onStart - Callback triggered when speaking starts.
 * @param {function} onEnd - Callback triggered when speaking finishes or fails.
 */
export function speak(text, onStart, onEnd) {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    console.warn('Speech synthesis not supported in this browser.');
    if (onEnd) onEnd();
    return;
  }

  // Cancel any ongoing or queued speech to prevent overlapping
  window.speechSynthesis.cancel();

  // Create new utterance
  const utterance = new SpeechSynthesisUtterance(text);

  // Setup callbacks
  if (onStart) {
    utterance.onstart = () => {
      onStart();
    };
  }

  const handleEnd = () => {
    if (onEnd) onEnd();
  };

  utterance.onend = handleEnd;
  utterance.onerror = (event) => {
    console.error('SpeechSynthesisUtterance error:', event);
    handleEnd();
  };

  // Configure voice settings for a natural reading experience
  utterance.rate = 1.0;  // Normal speed
  utterance.pitch = 1.0; // Normal pitch
  utterance.volume = 1.0; // Full volume

  // Try to find a high-quality natural English voice
  const voices = window.speechSynthesis.getVoices();
  const preferredVoice = voices.find(
    (voice) =>
      voice.lang.startsWith('en-') && 
      (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Microsoft'))
  ) || voices.find((voice) => voice.lang.startsWith('en-'));

  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }

  // Speak response
  window.speechSynthesis.speak(utterance);
}

/**
 * Stop any current speech playback.
 */
export function stopSpeaking() {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}
