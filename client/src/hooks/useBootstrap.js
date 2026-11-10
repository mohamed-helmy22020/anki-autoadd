'use client';

import { useEffect, useState } from 'react';
import { api } from '../api/index.js';
import { FALLBACK_SETTINGS, loadStoredSettings } from '../settings/index.js';

export function useBootstrap(initialLanguages = []) {
  const [stored] = useState(() => loadStoredSettings());
  const [settings, setSettings] = useState(FALLBACK_SETTINGS);
  const [defaults, setDefaults] = useState(FALLBACK_SETTINGS);
  const [languages, setLanguages] = useState(initialLanguages);

  useEffect(() => {
    if (stored) setSettings({ ...FALLBACK_SETTINGS, ...stored });
  }, [stored]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const config = await api.getConfig();
        if (cancelled) return;
        const merged = { ...FALLBACK_SETTINGS, ...config.defaults };
        setDefaults(merged);
        if (stored) setSettings({ ...FALLBACK_SETTINGS, ...stored });
        else setSettings(merged);
      } catch {
        // Keep the fallback settings so the UI can render immediately.
      }

      try {
        const languagesResult = await api.getLanguages();
        if (!cancelled) setLanguages(languagesResult);
      } catch {
        // Language names fall back to their codes.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return { settings, setSettings, defaults, languages };
}
