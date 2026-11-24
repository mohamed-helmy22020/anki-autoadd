'use client';

import { useEffect, useState } from 'react';

export function StorageSettings({ counts, onClear, onNotify }) {
  const [cacheCount, setCacheCount] = useState(counts?.cache ?? 0);
  const [extrasCount, setExtrasCount] = useState(counts?.extras ?? 0);

  useEffect(() => { setCacheCount(counts?.cache ?? 0); }, [counts?.cache]);
  useEffect(() => { setExtrasCount(counts?.extras ?? 0); }, [counts?.extras]);

  const clearCache = async () => {
    await onClear?.cache?.();
    setCacheCount(0);
    onNotify?.('Translation cache cleared');
  };

  const clearCustom = async () => {
    await onClear?.extras?.();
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
