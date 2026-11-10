'use client';

import { useVoices } from '../../hooks/useVoices.js';

function voiceMatches(voice, code) {
  if (!code || code === 'auto') return true;
  const base = String(code).toLowerCase().split('-')[0];
  return String(voice.lang).toLowerCase().startsWith(base);
}

export function SpeechSettings({ draft, onChange }) {
  const voices = useVoices();

  const sourceVoices = voices.filter((voice) => voiceMatches(voice, draft.sourceLang));
  const targetVoices = voices.filter((voice) => voiceMatches(voice, draft.targetLang));

  return (
    <section className="settings-section">
      <h3>Speech</h3>
      <p className="section-hint">Voice and playback for the speaker buttons.</p>

      <div className="field-grid">
        <label className="field">
          <span>Voice for source language</span>
          <select
            value={draft.sourceVoice}
            onChange={(event) => onChange('sourceVoice', event.target.value)}
          >
            <option value="">Automatic</option>
            {sourceVoices.map((voice) => (
              <option key={voice.name} value={voice.name}>
                {voice.name} ({voice.lang})
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Voice for target language</span>
          <select
            value={draft.targetVoice}
            onChange={(event) => onChange('targetVoice', event.target.value)}
          >
            <option value="">Automatic</option>
            {targetVoices.map((voice) => (
              <option key={voice.name} value={voice.name}>
                {voice.name} ({voice.lang})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="field-grid">
        <label className="field">
          <span>Rate: {Number(draft.speechRate).toFixed(2)}</span>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.05"
            value={draft.speechRate}
            onChange={(event) => onChange('speechRate', event.target.value)}
          />
        </label>

        <label className="field">
          <span>Pitch: {Number(draft.speechPitch).toFixed(2)}</span>
          <input
            type="range"
            min="0"
            max="2"
            step="0.05"
            value={draft.speechPitch}
            onChange={(event) => onChange('speechPitch', event.target.value)}
          />
        </label>
      </div>

      <label className="field">
        <span>Volume: {Math.round(Number(draft.speechVolume) * 100)}%</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={draft.speechVolume}
          onChange={(event) => onChange('speechVolume', event.target.value)}
        />
      </label>
    </section>
  );
}
