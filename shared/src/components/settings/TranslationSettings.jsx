'use client';

export function TranslationSettings({ draft, onChange }) {
  return (
    <section className="settings-section">
      <h3>Translation</h3>
      <p className="section-hint">Which services translate your lookups.</p>

      <div className="field-grid">
        <div className="field">
          <span>Providers</span>
          <div className="provider-toggles">
            {['libre', 'google', 'bing', 'ai'].map((key) => (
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
                  {key === 'ai' && 'AI Translate'}
                </span>
              </label>
            ))}
          </div>
        </div>

        <label className="field">
          <span>Main translation provider</span>
          <select
            value={draft.mainTranslationProvider}
            onChange={(event) => onChange('mainTranslationProvider', event.target.value)}
          >
            <option value="libre">LibreTranslate</option>
            <option value="google">Google Translate</option>
            <option value="bing">Bing Translate</option>
            <option value="ai">AI Translate</option>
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
