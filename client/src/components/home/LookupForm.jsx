'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '../../context/AppContext.jsx';
import { lookupHref } from '../../lib/lookupHref.js';
import { storeRecentSource } from '../../settings/recentSource.js';
import { storeRecentTarget } from '../../settings/recentTarget.js';
import { LanguageSelects } from '../ui/LanguageSelects.jsx';
import { SearchIcon, Spinner } from '../ui/icons/index.js';

export function LookupForm({ source, target, onPairChange }) {
  const [value, setValue] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);

  useEffect(() => {
    const reset = () => setIsTranslating(false);
    reset();
    window.addEventListener('pageshow', reset);
    return () => window.removeEventListener('pageshow', reset);
  }, []);
  const router = useRouter();
  const { settings } = useApp();

  const submit = (event) => {
    event.preventDefault();
    const word = value.trim();
    if (!word || isTranslating) return;
    setIsTranslating(true);
    storeRecentSource(source);
    storeRecentTarget(target);
    router.push(lookupHref(word, {
      source,
      target,
      alternatives: settings.alternativesCount,
    }));
  };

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
      <form className="lookup-form" onSubmit={submit}>
        <label className="sr-only" htmlFor="word-input">
          Word to translate
        </label>
        <div className="lookup-field">
          <SearchIcon className="lookup-icon" />
          <input
            id="word-input"
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              setIsTranslating(false);
            }}
            placeholder="Type a word, e.g. serendipity"
            autoComplete="off"
            autoFocus
            dir="auto"
          />
        </div>
        <button
          type="submit"
          className="button button-primary"
          disabled={!value.trim() || isTranslating}
        >
          {isTranslating ? (
            <>
              <Spinner />
              <span>Translating…</span>
            </>
          ) : (
            'Translate'
          )}
        </button>
      </form>
    </>
  );
}
