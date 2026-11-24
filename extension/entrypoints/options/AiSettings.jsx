import { useAiModels } from './useAiModels.js';

export function AiSettings({ draft, update }) {
  const { models, loading, error } = useAiModels(draft);

  return (
    <section>
      <h3>AI translation</h3>
      <label>
        Provider
        <select value={draft.aiProvider} onChange={(e) => update({ aiProvider: e.target.value })}>
          <option value="ollama">ollama</option>
          <option value="openai">openai</option>
        </select>
      </label>
      <label>
        Base URL
        <input value={draft.aiBaseUrl} onChange={(e) => update({ aiBaseUrl: e.target.value })} />
      </label>
      <label>
        Model
        {loading ? (
          <span>Loading models…</span>
        ) : (
          <select value={draft.aiModel} onChange={(e) => update({ aiModel: e.target.value })}>
            {models.map((model) => (
              <option key={model} value={model}>{model}</option>
            ))}
            {models.length === 0 && <option value={draft.aiModel}>{draft.aiModel}</option>}
          </select>
        )}
      </label>
      {error && <p>{error}</p>}
      <label>
        API key
        <input
          type="password"
          value={draft.aiApiKey}
          onChange={(e) => {
            update({ aiApiKey: e.target.value });
          }}
        />
      </label>
    </section>
  );
}
