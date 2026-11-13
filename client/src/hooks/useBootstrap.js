'use client';

import { useEffect, useState } from 'react';
import { api } from '../api/index.js';
import { FALLBACK_SETTINGS, loadStoredSettings } from '../settings/index.js';
import { LANGUAGES } from '../settings/languages.js';

export function useBootstrap(initialLanguages = [], initialConfig = null) {
  const [stored] = useState(() => loadStoredSettings());
  const [settings, setSettings] = useState(FALLBACK_SETTINGS);
  const [defaults, setDefaults] = useState(FALLBACK_SETTINGS);
  const [languages, setLanguages] = useState(LANGUAGES);

  useEffect(() => {
    if (stored) setSettings({ ...FALLBACK_SETTINGS, ...stored });
    if (initialConfig?.defaults) {
      const merged = { ...FALLBACK_SETTINGS, ...initialConfig.defaults };
      setDefaults(merged);
      if (!stored) setSettings(merged);
    }
  }, [stored, initialConfig]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      if (!initialConfig) {
        try {
          const config = await api.getConfig();
          if (cancelled) return;
          const merged = { ...FALLBACK_SETTINGS, ...config.defaults };
          setDefaults(merged);
          if (stored) setSettings({ ...FALLBACK_SETTINGS, ...stored });
          else setSettings(merged);
        } catch {
          // Keep fallback settings.
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [initialConfig, stored]);

  return { settings, setSettings, defaults, languages };
}
