'use client';

import Link from 'next/link';
import { ArrowLeftIcon, Spinner } from '../ui/icons/index.js';
import { SpeakButton } from '../ui/SpeakButton.jsx';

export function WordHeader({
  word,
  sourceLang,
  targetLang,
  sourceOptions = [],
  targetOptions = [],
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
          <div className="language-row-inline">
            <select
              value={sourceLang}
              onChange={(event) => onSourceChange?.(event.target.value)}
              aria-label="Source language"
            >
              {sourceOptions.map((language) => (
                <option key={language.code} value={language.code}>
                  {language.name}
                </option>
              ))}
            </select>
            <span className="language-arrow" aria-hidden="true">→</span>
            <select
              value={targetLang}
              onChange={(event) => onTargetChange?.(event.target.value)}
              aria-label="Target language"
            >
              {targetOptions.map((language) => (
                <option key={language.code} value={language.code}>
                  {language.name}
                </option>
              ))}
            </select>
          </div>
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