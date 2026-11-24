import { AiSettings, AnkiSettings, HistorySettings, LanguageSelects, SettingsFooter, SpeechSettings, StorageSettings, ThemeToggle, TranslationSettings, BookIcon } from 'shared/components';
import { FALLBACK_SETTINGS } from 'shared/settings';
import { useSettings } from './useSettings.js';
import { useAiModels } from './useAiModels.js';
import { useAnkiSuggestions } from './useAnkiSuggestions.js';
import { useVoices } from './useVoices.js';
import { useCleanupCounts } from './useCleanupCounts.js';
import { clearRecent, clearCache, clearCustomTranslations } from '../../lib/settingsStore.js';

export function App() {
  const { draft, setDraft, error, saved, theme, toggle, save } = useSettings();
  const aiModels = useAiModels(draft);
  const { decks, noteTypes, fields, fieldsState } = useAnkiSuggestions(draft, setDraft);
  const voices = useVoices();
  const { counts, refresh } = useCleanupCounts();
  const update = (patch) => setDraft((current) => ({ ...current, ...patch }));
  const onChange = (key, value) => update({ [key]: value });

  return (
    <main className="app">
      <header className="app-header">
        <div className="app-header-inner">
          <div className="brand"><span className="brand-mark">A</span><span className="brand-text">Anki Autoadd</span></div>
          <div className="header-right">
            <ThemeToggle onToggle={toggle} />
            <a className="button button-ghost settings-button" href="http://localhost:3000/docs" target="_blank" rel="noreferrer"><BookIcon className="icon" />Docs</a>
          </div>
        </div>
      </header>
      <div className="shell">
        <div className="word-page">
          <div className="modal-header"><div><p className="eyebrow">Preferences</p><h1>Settings</h1></div></div>
          <form className="settings-form" onSubmit={(e) => { e.preventDefault(); save(); }}>
            <section className="settings-section">
              <h3>Languages</h3>
              <LanguageSelects source={draft.sourceLang} target={draft.targetLang} onSourceChange={(v) => update({ sourceLang: v })} onTargetChange={(v) => update({ targetLang: v })} />
            </section>
            <TranslationSettings draft={draft} onChange={onChange} />
            <AiSettings draft={draft} onChange={onChange} {...aiModels} />
            <AnkiSettings draft={draft} decks={decks} noteTypes={noteTypes} fields={fields} fieldsState={fieldsState} onChange={onChange} />
            <SpeechSettings draft={draft} onChange={onChange} voices={voices} />
            <HistorySettings count={counts.recent} onClear={async () => { await clearRecent(); refresh(); }} />
            <StorageSettings counts={{ cache: counts.cache, extras: counts.extras }} onClear={{ cache: async () => { await clearCache(); refresh(); }, extras: async () => { await clearCustomTranslations(); refresh(); } }} />
            {error && <p className="form-error">{error}</p>}
            {saved && <p className="inline-hint">Saved.</p>}
            <SettingsFooter onReset={() => setDraft({ ...FALLBACK_SETTINGS })} onCancel={() => window.location.reload()} />
          </form>
        </div>
      </div>
    </main>
  );
}
