/**
 * Converts text into spoken audio using the browser's native SpeechSynthesis API.
 * 
 * @param {string} text - The response text from Poko AI to be spoken.
 * @param {function} onStart - Callback triggered when speaking starts.
 * @param {function} onEnd - Callback triggered when speaking finishes or fails.
 * @param {number} rate - Configurable speaking rate (speed). Default is 1.0.
 * @param {number} pitch - Configurable pitch. Default is 1.0.
 */
export function speak(text, onStart, onEnd, rate = 1.0, pitch = 1.0) {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    console.warn('Speech synthesis not supported in this browser.');
    if (onEnd) onEnd();
    return;
  }

  // Cancel any ongoing or queued speech to prevent overlapping
  window.speechSynthesis.cancel();

  // Clean the text slightly for better pronunciation (remove markdown bold symbols, bullet points)
  const cleanText = text
    .replace(/\*\*?/g, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .trim();

  if (!cleanText) {
    if (onEnd) onEnd();
    return;
  }

  // Create new utterance
  const utterance = new SpeechSynthesisUtterance(cleanText);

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

  // Configure voice settings
  utterance.rate = rate;
  utterance.pitch = pitch;
  utterance.volume = 1.0;

  // Try to find a high-quality natural English voice
  const selectVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    return voices.find(
      (voice) =>
        voice.lang.startsWith('en-') && 
        (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Microsoft'))
    ) || voices.find((voice) => voice.lang.startsWith('en-')) || voices[0];
  };

  const preferredVoice = selectVoice();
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
