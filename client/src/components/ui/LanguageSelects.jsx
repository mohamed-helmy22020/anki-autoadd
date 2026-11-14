'use client';

import { useEffect, useRef, useState } from 'react';
import { SOURCE_LANGUAGES, TARGET_LANGUAGES } from '../../settings/languages.js';

function matches(language, query) {
  const text = query.trim().toLowerCase();
  if (!text) return true;
  return (
    language.name.toLowerCase().includes(text) ||
    language.code.toLowerCase().includes(text)
  );
}

function LanguageSelect({ value, options, onChange, ariaLabel }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const selected = options.find((language) => language.code === value) ?? options[0];
  const filtered = options.filter((language) => matches(language, query));

  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        setOpen(false);
        setQuery('');
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        setQuery('');
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    inputRef.current?.focus();

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const choose = (code) => {
    onChange?.(code);
    setOpen(false);
    setQuery('');
  };

  return (
    <div className="language-select" ref={containerRef}>
      <button
        type="button"
        className="language-select-trigger"
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
      >
        <span>{selected?.name}</span>
        <span className="language-select-caret" aria-hidden="true">▾</span>
      </button>

      {open && (
        <div className="language-select-menu" role="listbox" aria-label={ariaLabel}>
          <input
            ref={inputRef}
            type="search"
            className="language-select-filter"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter…"
            aria-label={`${ariaLabel} filter`}
          />
          <div className="language-select-options">
            {filtered.length === 0 ? (
              <p className="language-select-empty">No matches</p>
            ) : (
              filtered.map((language) => (
                <button
                  key={language.code}
                  type="button"
                  role="option"
                  aria-selected={language.code === value}
                  className={`language-select-option${language.code === value ? ' is-selected' : ''}`}
                  onClick={() => choose(language.code)}
                >
                  {language.name}
                  <span className="language-select-code">{language.code}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function LanguageSelects({ source, target, onSourceChange, onTargetChange }) {
  return (
    <div className="language-row-inline">
      <LanguageSelect
        value={source}
        options={SOURCE_LANGUAGES}
        onChange={onSourceChange}
        ariaLabel="Source language"
      />
      <span className="language-arrow" aria-hidden="true">→</span>
      <LanguageSelect
        value={target}
        options={TARGET_LANGUAGES}
        onChange={onTargetChange}
        ariaLabel="Target language"
      />
    </div>
  );
}
