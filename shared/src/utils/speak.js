export function isSpeechSupported() {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance === 'function'
  );
}

function pickVoice(voices, lang) {
  if (!voices.length || !lang) return null;
  const target = String(lang).toLowerCase();
  const base = target.split('-')[0];
  return (
    voices.find((voice) => voice.lang.toLowerCase() === target) ||
    voices.find((voice) => voice.lang.toLowerCase().startsWith(`${base}-`)) ||
    voices.find((voice) => voice.lang.toLowerCase().split('-')[0] === base) ||
    null
  );
}

export function speak(text, lang, { voiceName, rate = 1, pitch = 1, volume = 1, onEnd, onError } = {}) {
  if (!isSpeechSupported() || !text) return null;

  try {
    window.speechSynthesis.cancel();

    const voices = window.speechSynthesis.getVoices();
    const voice =
      (voiceName && voices.find((item) => item.name === voiceName)) ||
      pickVoice(voices, lang);

    const utterance = new window.SpeechSynthesisUtterance(text);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else if (lang) {
      utterance.lang = lang;
    }
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = volume;

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      onEnd?.();
    };
    utterance.onend = finish;
    utterance.onerror = (event) => {
      // eslint-disable-next-line no-console
      console.warn('Speech synthesis failed:', event?.error || event);
      onError?.(event);
      finish();
    };

    window.speechSynthesis.speak(utterance);

    // Fallback in case the browser never fires onend.
    window.setTimeout(finish, Math.max(1500, text.length * 120));

    return utterance;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.warn('Speech synthesis threw:', error);
    onEnd?.();
    return null;
  }
}


export function voiceAvailable(lang) {
  if (!isSpeechSupported() || !lang) return false;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return false;
  return pickVoice(voices, lang) !== null;
}
