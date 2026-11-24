import { useVoices } from './useVoices.js';
import { voiceMatches } from '../../lib/voiceMatches.js';

export function SpeechSettings({ draft, update }) {
  const voices = useVoices();
  const sourceVoices = voices.filter((voice) => voiceMatches(voice, draft.sourceLang));
  const targetVoices = voices.filter((voice) => voiceMatches(voice, draft.targetLang));

  return (
    <>
      <label>Speech rate <input type="number" step="0.1" min="0.5" max="2" value={draft.speechRate} onChange={(e) => update({ speechRate: Number(e.target.value) })} /></label>
      <label>Speech pitch <input type="number" step="0.1" min="0" max="2" value={draft.speechPitch} onChange={(e) => update({ speechPitch: Number(e.target.value) })} /></label>
      <label>Speech volume <input type="number" step="0.1" min="0" max="1" value={draft.speechVolume} onChange={(e) => update({ speechVolume: Number(e.target.value) })} /></label>

      <label>
        Source voice
        <select value={draft.sourceVoice} onChange={(e) => update({ sourceVoice: e.target.value })}>
          <option value="">Automatic</option>
          {sourceVoices.map((voice) => (
            <option key={voice.voiceURI} value={voice.voiceURI}>{voice.name}</option>
          ))}
        </select>
      </label>

      <label>
        Target voice
        <select value={draft.targetVoice} onChange={(e) => update({ targetVoice: e.target.value })}>
          <option value="">Automatic</option>
          {targetVoices.map((voice) => (
            <option key={voice.voiceURI} value={voice.voiceURI}>{voice.name}</option>
          ))}
        </select>
      </label>
    </>
  );
}
