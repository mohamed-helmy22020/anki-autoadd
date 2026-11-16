'use client';

import { useEffect, useRef, useState } from 'react';
import { AI_PRESETS, findAiPreset } from '../../settings/aiPresets.js';

export function AiSettings({ draft, onChange }) {
  const [selectedKey, setSelectedKey] = useState(() => findAiPreset(draft).key);
  const manualRef = useRef(false);

  useEffect(() => {
    if (manualRef.current) {
      manualRef.current = false;
      return;
    }
    setSelectedKey(findAiPreset(draft).key);
  }, [draft.aiProvider, draft.aiBaseUrl]);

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
          <input
            type="text"
            list="ai-model-options"
            value={draft.aiModel}
            placeholder={preset.model || 'model name'}
            onChange={(event) => onChange('aiModel', event.target.value)}
          />
          <datalist id="ai-model-options">
            {preset.models.map((model) => (
              <option key={model} value={model} />
            ))}
          </datalist>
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
