'use client';

export function AiModelField({
  draft,
  models,
  loadingModels,
  modelError,
  customModel,
  setCustomModel,
  onChange,
}) {
  const modelIsListed = models.includes(draft.aiModel);

  return (
    <label className="field">
      <span>Model</span>
      {loadingModels ? (
        <p className="section-hint">Loading models…</p>
      ) : models.length > 0 ? (
        <>
          <select
            value={modelIsListed ? draft.aiModel : '__custom__'}
            onChange={(event) => {
              const value = event.target.value;
              if (value === '__custom__') {
                setCustomModel(true);
              } else {
                setCustomModel(false);
                onChange('aiModel', value);
              }
            }}
          >
            {models.map((model) => (
              <option key={model} value={model}>
                {model}
              </option>
            ))}
            <option value="__custom__">Custom model…</option>
          </select>
          {(customModel || !modelIsListed) && (
            <input
              type="text"
              value={draft.aiModel}
              placeholder="model name"
              onChange={(event) => onChange('aiModel', event.target.value)}
            />
          )}
        </>
      ) : (
        <input
          type="text"
          value={draft.aiModel}
          placeholder="model name"
          onChange={(event) => onChange('aiModel', event.target.value)}
        />
      )}
      {modelError && <p className="section-hint">{modelError}</p>}
    </label>
  );
}
