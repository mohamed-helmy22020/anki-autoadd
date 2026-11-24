import { useEffect, useState } from 'react';
import { FALLBACK_SETTINGS } from 'shared/settings';
import { loadSettings, saveSettings } from '../../lib/settingsStore.js';
import { loadTheme, storeTheme, resolveTheme, toggleTheme, applyTheme } from 'shared/theme';

export function useSettings() {
  const [draft, setDraft] = useState(FALLBACK_SETTINGS);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(false);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    (async () => {
      const settings = await loadSettings();
      setDraft(settings);
      const stored = await loadTheme();
      const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      const resolved = resolveTheme(stored, system);
      setTheme(resolved);
      applyTheme(resolved);
    })();
  }, []);

  async function save() {
    const result = await saveSettings(draft);
    if (!result.ok) {
      setError(result.error);
      setSaved(false);
      return;
    }
    setDraft(result.settings);
    setError(null);
    setSaved(true);
  }

  async function toggle() {
    const next = toggleTheme(theme);
    setTheme(next);
    await storeTheme(next);
    applyTheme(next);
  }

  return { draft, setDraft, error, saved, theme, toggle, save };
}
