import { deriveWordTranslations } from 'shared/utils';
import { splitSelectionWords } from '../lib/selectionWords.js';
import { LanguageSelects } from './index.js';
import { ProviderCard } from './index.js';
import { HealthIndicator } from './index.js';
import { useLookup } from '../entrypoints/popup/useLookup.js';

export function LookupView({ initialText = '' }) {
  const {
    text, setText, source, setSource, target, setTarget, alternatives, setAlternatives,
    settings, health, state, recent, extras, manual, setManual, runLookup, saveManual,
  } = useLookup(initialText);

  const derived = deriveWordTranslations(state, settings, extras);

  return (
    <main>
      <h1>Anki Autoadd</h1>
      <HealthIndicator health={health} />
      <button onClick={() => chrome.runtime.sendMessage({ type: 'open-options' })}>Settings</button>
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
      <LanguageSelects source={source} target={target} onSource={setSource} onTarget={setTarget} />
      <label>
        Alternatives
        <input type="number" min="0" max="5" value={alternatives} onChange={(e) => setAlternatives(Number(e.target.value))} />
      </label>
      <button onClick={() => runLookup()}>Translate</button>
      {splitSelectionWords(initialText).length > 1 && (
        <div>
          {splitSelectionWords(initialText).map((word) => (
            <button key={word} onClick={() => { setText(word); runLookup(word); }}>
              {word}
            </button>
          ))}
        </div>
      )}
      <div>
        {recent.map((word) => (
          <button key={word} onClick={() => { setText(word); runLookup(word); }}>
            {word}
          </button>
        ))}
      </div>
      <div>
        {derived.providers.map((provider) => (
          <ProviderCard key={provider.key} provider={provider} />
        ))}
      </div>
      <input value={manual} onChange={(e) => setManual(e.target.value)} placeholder="Add custom translation" />
      <button onClick={() => saveManual(manual)}>Save</button>
      {extras.length > 0 && (
        <div>
          {extras.map((value) => (
            <span key={value}>{value}</span>
          ))}
        </div>
      )}
    </main>
  );
}
