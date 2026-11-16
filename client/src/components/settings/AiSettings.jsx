'use client';

import { useEffect, useRef, useState } from 'react';
import { api } from '../../api/index.js';
import { AI_PRESETS, findAiPreset } from '../../settings/aiPresets.js';

export function AiSettings({ draft, onChange }) {
  const [selectedKey, setSelectedKey] = useState(() => findAiPreset(draft).key);
  const [models, setModels] = useState([]);
  const [loadingModels, setLoadingModels] = useState(false);
  const [modelError, setModelError] = useState('');
  const [customModel, setCustomModel] = useState(false);
  const manualRef = useRef(false);

  useEffect(() => {
    if (manualRef.current) {
      manualRef.current = false;
      return;
    }
    setSelectedKey(findAiPreset(draft).key);
  }, [draft.aiProvider, draft.aiBaseUrl]);

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      setLoadingModels(true);
      setModelError('');

      api
        .aiModels({
          provider: draft.aiProvider,
          baseUrl: draft.aiBaseUrl,
          apiKey: draft.aiApiKey,
        })
        .then((result) => {
          if (cancelled) return;
          const list = Array.isArray(result?.models) ? result.models : [];
          setModels(list);
          setCustomModel(list.length > 0 && !list.includes(draft.aiModel));
        })
        .catch((error) => {
          if (cancelled) return;
          setModels([]);
          setModelError(error?.message || 'Could not load models.');
          setCustomModel(true);
        })
        .finally(() => {
          if (!cancelled) setLoadingModels(false);
        });
    }, 400);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [draft.aiProvider, draft.aiBaseUrl, draft.aiApiKey]);

  const preset = AI_PRESETS.find((item) => item.key === selectedKey) || findAiPreset(draft);

  const applyPreset = (next) => {
    if (!next) return;
    manualRef.current = true;
    setSelectedKey(next.key);
    onChange('aiProvider', next.provider);
    if (next.key !== 'custom') {
      onChange('aiBaseUrl', next.baseUrl);
      onChange('aiModel', next.model);
    }
  };

  const modelIsListed = models.includes(draft.aiModel);

  return (
    <section className="settings-section">
      <h3>AI translation</h3>
      <p className="section-hint">
        Use a local model with Ollama or LM Studio, or a cloud API such as OpenAI, OpenRouter, or
        Groq. Settings stay in this browser.
      </p>

      <div className="field-grid">
        <label className="field">
          <span>Service</span>
          <select
            value={preset.key}
            onChange={(event) =>
              applyPreset(AI_PRESETS.find((item) => item.key === event.target.value))
            }
          >
            {AI_PRESETS.map((item) => (
              <option key={item.key} value={item.key}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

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

        <label className="field">
          <span>Base URL</span>
          <input
            type="text"
            value={draft.aiBaseUrl}
            placeholder={preset.baseUrl || 'https://example.com/v1'}
            onChange={(event) => onChange('aiBaseUrl', event.target.value)}
          />
        </label>

        <label className="field">
          <span>API key</span>
          <input
            type="password"
            value={draft.aiApiKey}
            placeholder={preset.key === 'ollama' || preset.key === 'lmstudio' ? 'Not needed locally' : ''}
            onChange={(event) => onChange('aiApiKey', event.target.value)}
          />
        </label>
      </div>
    </section>
  );
}
