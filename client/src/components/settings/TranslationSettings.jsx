'use client';

import { ensureOption } from '../../utils/ensureOption.js';
import { SwapIcon } from '../ui/icons/index.js';

export function TranslationSettings({ draft, languages, onChange }) {
  const sourceOptions = ensureOption(
    [{ code: 'auto', name: 'Detect language' }, ...languages],
    draft.sourceLang,
  );
  const targetOptions = ensureOption(languages, draft.targetLang);

  return (
    <section className="settings-section">
      <h3>Translation</h3>
      <p className="section-hint">Languages passed to LibreTranslate.</p>

      <div className="language-row">
        <label className="field">
          <span>Translate from</span>
          <select
            value={draft.sourceLang}
            onChange={(event) => onChange('sourceLang', event.target.value)}
          >
            {sourceOptions.map((language) => (
              <option key={language.code} value={language.code}>
                {language.name}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          className="swap-button"
          onClick={() => onChange('swap')}
          disabled={draft.sourceLang === 'auto'}
          title={draft.sourceLang === 'auto' ? 'Choose a source language to swap' : 'Swap languages'}
          aria-label="Swap languages"
        >
          <SwapIcon className="icon" />
        </button>

        <label className="field">
          <span>Translate to</span>
          <select
            value={draft.targetLang}
            onChange={(event) => onChange('targetLang', event.target.value)}
          >
            {targetOptions.map((language) => (
              <option key={language.code} value={language.code}>
                {language.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="field-grid">
        <label className="field">
          <span>Providers</span>
          <div className="provider-toggles">
            {['libre', 'google', 'bing'].map((key) => (
              <label key={key} className="provider-toggle" data-provider={key}>
                <input
                  type="checkbox"
                  checked={draft.providers?.[key] ?? true}
                  onChange={(event) =>
                    onChange('providers', {
                      ...(draft.providers ?? {}),
                      [key]: event.target.checked,
                    })
                  }
                />
                <span className="provider-dot" aria-hidden="true" />
                <span className="provider-name">
                  {key === 'libre' && 'LibreTranslate'}
                  {key === 'google' && 'Google Translate'}
                  {key === 'bing' && 'Bing Translate'}
                </span>
              </label>
            ))}
          </div>
        </label>

        <label className="field">
          <span>Main translation provider</span>
          <select
            value={draft.mainTranslationProvider}
            onChange={(event) => onChange('mainTranslationProvider', event.target.value)}
          >
            <option value="libre">LibreTranslate</option>
            <option value="google">Google Translate</option>
            <option value="bing">Bing Translate</option>
          </select>
        </label>

        <label className="field">
          <span>Number of alternatives</span>
          <input
            type="number"
            min="0"
            max="5"
            value={draft.alternativesCount}
            onChange={(event) => onChange('alternativesCount', event.target.value)}
          />
        </label>
      </div>
    </section>
  );
}
