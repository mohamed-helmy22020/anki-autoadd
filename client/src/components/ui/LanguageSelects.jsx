'use client';

import { SOURCE_LANGUAGES, TARGET_LANGUAGES } from '../../settings/languages.js';

export function LanguageSelects({ source, target, onSourceChange, onTargetChange }) {
  return (
    <div className="language-row-inline">
      <select
        value={source}
        onChange={(event) => onSourceChange?.(event.target.value)}
        aria-label="Source language"
      >
        {SOURCE_LANGUAGES.map((language) => (
          <option key={language.code} value={language.code}>
            {language.name}
          </option>
        ))}
      </select>
      <span className="language-arrow" aria-hidden="true">→</span>
      <select
        value={target}
        onChange={(event) => onTargetChange?.(event.target.value)}
        aria-label="Target language"
      >
        {TARGET_LANGUAGES.map((language) => (
          <option key={language.code} value={language.code}>
            {language.name}
          </option>
        ))}
      </select>
    </div>
  );
}
