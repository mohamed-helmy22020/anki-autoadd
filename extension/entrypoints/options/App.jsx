import { useSettings } from './useSettings.js';
import { ProviderSettings } from './ProviderSettings.jsx';
import { AnkiSettings } from './AnkiSettings.jsx';
import { AiSettings } from './AiSettings.jsx';
import { SpeechSettings } from './SpeechSettings.jsx';
import { StorageSettings } from './StorageSettings.jsx';

export function App() {
  const { draft, setDraft, error, saved, theme, toggle, save } = useSettings();

  function update(patch) {
    setDraft((current) => ({ ...current, ...patch }));
  }

  return (
    <main>
      <h1>Settings</h1>
      <button onClick={toggle}>Theme: {theme}</button>
      <a href="http://localhost:3000/docs" target="_blank" rel="noreferrer">Documentation</a>

      <ProviderSettings draft={draft} update={update} />
      <AnkiSettings draft={draft} update={update} />
      <AiSettings draft={draft} update={update} />
      <SpeechSettings draft={draft} update={update} />
      <StorageSettings />

      <button onClick={save}>Save settings</button>
      {error && <p>{error}</p>}
      {saved && <p>Saved.</p>}
    </main>
  );
}
