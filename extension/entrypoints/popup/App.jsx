import { deriveWordTranslations } from 'shared/utils';
import { LanguageSelects } from '../../components/index.js';
import { ProviderCard } from '../../components/index.js';
import { HealthIndicator } from '../../components/index.js';
import { useLookup } from './useLookup.js';

export function App() {
  const {
    text, setText, source, setSource, target, setTarget, alternatives, setAlternatives,
    settings, health, state, recent, extras, manual, setManual, runLookup, saveManual,
  } = useLookup();

  const derived = deriveWordTranslations(state, settings, extras);

  return (
    <main>
      <h1>Anki Autoadd</h1>
      <HealthIndicator health={health} />
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
      <LanguageSelects source={source} target={target} onSource={setSource} onTarget={setTarget} />
      <label>
        Alternatives
        <input type="number" min="0" max="5" value={alternatives} onChange={(e) => setAlternatives(Number(e.target.value))} />
      </label>
      <button onClick={() => runLookup()}>Translate</button>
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
    </main>
  );
}
