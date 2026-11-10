'use client';

import { useEffect, useState } from 'react';
import { SpeakerIcon } from './icons/index.js';
import { isSpeechSupported, speak, voiceAvailable } from '../../utils/speak.js';

export function SpeakButton({ text, lang, voiceName = '', rate = 1, pitch = 1, volume = 1, label = 'Listen' }) {
  const [speaking, setSpeaking] = useState(false);
  const [failed, setFailed] = useState(false);
  const [muted, setMuted] = useState(false);
  const [supported, setSupported] = useState(false);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const ok = Boolean(isSpeechSupported() && lang && text);
    setSupported(ok);
    if (!ok) return undefined;

    const update = () => setAvailable(voiceAvailable(lang));
    update();
    window.speechSynthesis.addEventListener('voiceschanged', update);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', update);
  }, [lang, text]);

  if (!supported || !available) return <span className="icon-button speak-button speak-button-placeholder" aria-hidden="true" style={{ visibility: 'hidden' }} />;

  const onClick = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    if (volume <= 0) {
      setMuted(true);
      window.setTimeout(() => setMuted(false), 2000);
      return;
    }

    setFailed(false);
    setSpeaking(true);
    const utterance = speak(text, lang, {
      voiceName,
      rate,
      pitch,
      volume,
      onEnd: () => setSpeaking(false),
      onError: () => {
        setSpeaking(false);
        setFailed(true);
        window.setTimeout(() => setFailed(false), 2200);
      },
    });

    if (!utterance) {
      setSpeaking(false);
      setFailed(true);
      window.setTimeout(() => setFailed(false), 2200);
    }
  };

  const title = muted
    ? 'Volume is set to 0 in Settings'
    : failed
      ? 'Speech is not available for this language'
      : speaking
        ? 'Stop'
        : label;

  return (
    <button
      type="button"
      className={`icon-button speak-button${speaking ? ' is-speaking' : ''}${failed ? ' is-failed' : ''}${muted ? ' is-muted' : ''}`}
      onClick={onClick}
      aria-label={title}
      title={title}
      aria-pressed={speaking}
    >
      <SpeakerIcon className="icon" />
    </button>
  );
}
