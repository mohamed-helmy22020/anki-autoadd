'use client';

import Link from 'next/link';
import { ArrowLeftIcon, Spinner } from '../ui/icons/index.js';
import { SpeakButton } from '../ui/SpeakButton.jsx';
import { LanguageSelects } from '../ui/LanguageSelects.jsx';

export function WordHeader({
  word,
  sourceLang,
  targetLang,
  onSourceChange,
  onTargetChange,
  loading,
  speakLang,
  voiceName,
  rate,
  pitch,
  volume,
  onRefresh,
}) {
  return (
    <>
      <Link href="/" className="back-link">
        <ArrowLeftIcon className="icon" />
        New lookup
      </Link>

      <header className="word-header">
        <div>
          <LanguageSelects
            source={sourceLang}
            target={targetLang}
            onSourceChange={onSourceChange}
            onTargetChange={onTargetChange}
          />
          <h1 className="word-title" dir="auto">
            {word}
          </h1>
        </div>
        <div className="word-header-actions">
          <SpeakButton
            text={word}
            lang={speakLang}
            voiceName={voiceName}
            rate={rate}
            pitch={pitch}
            volume={volume}
            label={`Listen to ${word}`}
          />
          <button
            type="button"
            className="button button-ghost"
            onClick={onRefresh}
            disabled={loading}
          >
            {loading ? <Spinner /> : 'Refresh'}
          </button>
        </div>
      </header>
    </>
  );
}