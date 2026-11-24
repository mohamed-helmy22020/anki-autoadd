'use client';

import { LanguageSelects } from './LanguageSelects.jsx';
import { SearchIcon, Spinner } from './icons/index.js';

export function LookupForm({ source, target, value, onChange, onPairChange, onSubmit, isTranslating = false, autoFocus = false }) {
  return (
    <>
      <div className="lookup-languages">
        <LanguageSelects
          source={source}
          target={target}
          onSourceChange={(next) => onPairChange({ source: next, target })}
          onTargetChange={(next) => onPairChange({ source, target: next })}
        />
      </div>
      <form className="lookup-form" onSubmit={onSubmit}>
        <label className="sr-only" htmlFor="word-input">Word to translate</label>
        <div className="lookup-field">
          <SearchIcon className="lookup-icon" />
          <input
            id="word-input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Type a word, e.g. serendipity"
            autoComplete="off"
            autoFocus={autoFocus}
            dir="auto"
          />
        </div>
        <button type="submit" className="button button-primary" disabled={!value.trim() || isTranslating}>
          {isTranslating ? (<><Spinner /><span>Translating…</span></>) : 'Translate'}
        </button>
      </form>
    </>
  );
}
