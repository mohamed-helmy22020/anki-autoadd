'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '../../context/AppContext.jsx';
import { storeRecentTarget } from '../../settings/recentTarget.js';
import { LanguageSelects } from '../ui/LanguageSelects.jsx';
import { SearchIcon } from '../ui/icons/index.js';

export function LookupForm({ source, target, onPairChange }) {
  const [value, setValue] = useState('');
  const router = useRouter();
  const { settings } = useApp();

  const submit = (event) => {
    event.preventDefault();
    const word = value.trim();
    if (!word) return;
    storeRecentTarget(target);
    const params = new URLSearchParams({
      source,
      target,
      alternatives: String(settings.alternativesCount),
    });
    router.push(`/sentence/${encodeURIComponent(word)}?${params}`);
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
            onChange={(event) => setValue(event.target.value)}
            placeholder="Type a word, e.g. serendipity"
            autoComplete="off"
            autoFocus
            dir="auto"
          />
        </div>
        <button type="submit" className="button button-primary" disabled={!value.trim()}>
          Translate
        </button>
      </form>
    </>
  );
}
