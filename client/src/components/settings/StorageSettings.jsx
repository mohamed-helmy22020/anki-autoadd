'use client';

import { useEffect, useState } from 'react';
import { clearExtras, countExtras } from '../../storage/extras.js';
import {
  clearTranslationCache,
  countCachedTranslations,
} from '../../storage/translationCache.js';

export function StorageSettings({ onNotify }) {
  const [cacheCount, setCacheCount] = useState(0);
  const [extrasCount, setExtrasCount] = useState(0);

  const refresh = () => {
    setCacheCount(countCachedTranslations());
    setExtrasCount(countExtras());
  };

  useEffect(() => {
    refresh();
  }, []);

  const clearCache = () => {
    clearTranslationCache();
    setCacheCount(0);
    onNotify?.('Translation cache cleared');
  };

  const clearCustom = () => {
    clearExtras();
    setExtrasCount(0);
    onNotify?.('Custom translations cleared');
  };

  return (
    <section className="settings-section">
      <h3>Storage</h3>
      <p className="section-hint">Cached translations and your own translations.</p>

      <div className="field-grid">
        <div className="field">
          <span>Translation cache ({cacheCount})</span>
          <button
            type="button"
            className="button button-danger section-action"
            onClick={clearCache}
            disabled={cacheCount === 0}
          >
            Clear cache
          </button>
        </div>

        <div className="field">
          <span>Custom translations ({extrasCount})</span>
          <button
            type="button"
            className="button button-danger section-action"
            onClick={clearCustom}
            disabled={extrasCount === 0}
          >
            Clear custom translations
          </button>
        </div>
      </div>
    </section>
  );
}
