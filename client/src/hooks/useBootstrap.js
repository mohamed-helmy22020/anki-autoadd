import { useEffect, useState } from 'react';
import { api } from '../api/index.js';
import { FALLBACK_SETTINGS, loadStoredSettings } from '../settings/index.js';

export function useBootstrap() {
  const [settings, setSettings] = useState(() => loadStoredSettings());
  const [defaults, setDefaults] = useState(FALLBACK_SETTINGS);
  const [languages, setLanguages] = useState([]);
  const [decks, setDecks] = useState([]);
  const [noteTypes, setNoteTypes] = useState([]);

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

  return { settings, setSettings, defaults, languages, decks, noteTypes };
}
