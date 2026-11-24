'use client';

import { LanguageSelect } from './LanguageSelect.jsx';
import { SOURCE_LANGUAGES, TARGET_LANGUAGES } from '../settings/index.js';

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
