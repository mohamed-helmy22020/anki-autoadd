import { useEffect, useRef, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { api } from './api.js';
import { FALLBACK_SETTINGS, loadStoredSettings, storeSettings } from './settings.js';
import Header from './components/Header.jsx';
import HomePage from './components/HomePage.jsx';
import WordPage from './components/WordPage.jsx';
import SettingsDialog from './components/SettingsDialog.jsx';
import { Spinner } from './components/Icons.jsx';

function NotFound() {
  return (
    <section className="empty-state">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <a className="button button-primary" href="/">
        Back to the lookup
      </a>
    </section>
  );
}

export default function App() {
  const [settings, setSettings] = useState(() => loadStoredSettings());
  const [defaults, setDefaults] = useState(FALLBACK_SETTINGS);
  const [languages, setLanguages] = useState([]);
  const [decks, setDecks] = useState([]);
  const [noteTypes, setNoteTypes] = useState([]);
  const [health, setHealth] = useState({ libretranslate: null, anki: null });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const notify = (message, tone = 'success') => {
    clearTimeout(toastTimer.current);
    setToast({ message, tone });
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const [configResult, languageResult, deckResult, noteTypeResult] = await Promise.allSettled([
        api.getConfig(),
        api.getLanguages(),
        api.getDecks(),
        api.getNoteTypes(),
      ]);

      if (cancelled) return;

      const serverDefaults =
        configResult.status === 'fulfilled' ? configResult.value.defaults : {};
      const mergedDefaults = { ...FALLBACK_SETTINGS, ...serverDefaults };

      setDefaults(mergedDefaults);
      setSettings((current) => current ?? mergedDefaults);

      if (languageResult.status === 'fulfilled') setLanguages(languageResult.value);
      if (deckResult.status === 'fulfilled') setDecks(deckResult.value);
      if (noteTypeResult.status === 'fulfilled') setNoteTypes(noteTypeResult.value);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    const checkHealth = async () => {
      try {
        const result = await api.health();
        if (!cancelled) setHealth(result);
      } catch {
        if (!cancelled) {
          setHealth({
            libretranslate: { ok: false, error: 'App server unreachable' },
            anki: { ok: false, error: 'App server unreachable' },
          });
        }
      }
    };

    checkHealth();
    const timer = setInterval(checkHealth, 30000);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  const handleSaveSettings = (next) => {
    setSettings(next);
    storeSettings(next);
    setSettingsOpen(false);
    notify('Settings saved');
  };

  if (!settings) {
    return (
      <div className="boot-screen">
        <Spinner />
        <p>Loading settings…</p>
      </div>
    );
  }

  return (
    <div className="app">
      <Header health={health} onOpenSettings={() => setSettingsOpen(true)} />

      <main className="shell">
        <Routes>
          <Route path="/" element={<HomePage health={health} />} />
          <Route
            path="/word/:word"
            element={<WordPage settings={settings} languages={languages} notify={notify} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <SettingsDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        defaults={defaults}
        onSave={handleSaveSettings}
        languages={languages}
        decks={decks}
        noteTypes={noteTypes}
      />

      {toast && (
        <div className={`toast toast-${toast.tone}`} role="status">
          {toast.message}
        </div>
      )}
    </div>
  );
}
