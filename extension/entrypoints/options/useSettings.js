import { useEffect, useState } from 'react';
import { FALLBACK_SETTINGS } from 'shared/settings';
import { loadSettings, saveSettings } from '../../lib/settingsStore.js';
import { toggleTheme, applyTheme } from 'shared/theme';
import { getExtensionTheme, setExtensionTheme } from '../../lib/theme.js';

export function useSettings() {
  const [draft, setDraft] = useState(FALLBACK_SETTINGS);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(false);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    (async () => {
      const settings = await loadSettings();
      setDraft(settings);
      const resolved = await getExtensionTheme();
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
    await setExtensionTheme(next);
    applyTheme(next);
  }

  return { draft, setDraft, error, saved, theme, toggle, save };
}
