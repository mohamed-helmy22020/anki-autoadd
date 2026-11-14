'use client';

export function AiSettings({ draft, onChange }) {
  return (
    <section className="settings-section">
      <h3>AI translation</h3>
      <p className="section-hint">OpenAI-compatible or Ollama endpoint.</p>

      <div className="field-grid">
        <label className="field">
          <span>Provider</span>
          <select
            value={draft.aiProvider}
            onChange={(event) => onChange('aiProvider', event.target.value)}
          >
            <option value="ollama">Ollama (local)</option>
            <option value="openai">OpenAI / ChatGPT</option>
          </select>
        </label>

        <label className="field">
          <span>Model</span>
          <input
            type="text"
            value={draft.aiModel}
            onChange={(event) => onChange('aiModel', event.target.value)}
          />
        </label>

        <label className="field">
          <span>Base URL</span>
          <input
            type="text"
            value={draft.aiBaseUrl}
            onChange={(event) => onChange('aiBaseUrl', event.target.value)}
          />
        </label>

        <label className="field">
          <span>API key</span>
          <input
            type="password"
            value={draft.aiApiKey}
            onChange={(event) => onChange('aiApiKey', event.target.value)}
          />
        </label>
      </div>
    </section>
  );
}
