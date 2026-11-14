'use client';

import { useState } from 'react';
import { SOURCE_LANGUAGES, TARGET_LANGUAGES } from '../../settings/languages.js';

function matches(language, query) {
  const text = query.trim().toLowerCase();
  if (!text) return true;
  return (
    language.name.toLowerCase().includes(text) ||
    language.code.toLowerCase().includes(text)
  );
}

function LanguageSelect({ value, options, onChange, filter, onFilterChange, ariaLabel }) {
  const filtered = options.filter((language) => matches(language, filter));
  const selected = options.find((language) => language.code === value);
  const visible = selected && !filtered.includes(selected) ? [selected, ...filtered] : filtered;

  return (
    <div className="language-select">
      <input
        type="search"
        className="language-filter"
        value={filter}
        onChange={(event) => onFilterChange(event.target.value)}
        placeholder="Filter…"
        aria-label={`${ariaLabel} filter`}
      />
      <select value={value} onChange={(event) => onChange?.(event.target.value)} aria-label={ariaLabel}>
        {visible.map((language) => (
          <option key={language.code} value={language.code}>
            {language.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export function LanguageSelects({ source, target, onSourceChange, onTargetChange }) {
  const [sourceFilter, setSourceFilter] = useState('');
  const [targetFilter, setTargetFilter] = useState('');

  return (
    <div className="language-row-inline">
      <LanguageSelect
        value={source}
        options={SOURCE_LANGUAGES}
        onChange={onSourceChange}
        filter={sourceFilter}
        onFilterChange={setSourceFilter}
        ariaLabel="Source language"
      />
      <span className="language-arrow" aria-hidden="true">→</span>
      <LanguageSelect
        value={target}
        options={TARGET_LANGUAGES}
        onChange={onTargetChange}
        filter={targetFilter}
        onFilterChange={setTargetFilter}
        ariaLabel="Target language"
      />
    </div>
  );
}
