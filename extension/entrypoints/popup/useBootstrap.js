import { useEffect } from 'react';
import { FALLBACK_SETTINGS } from 'shared/settings';
import { loadLastPair } from '../../lib/persist.js';
import { loadSavedSettings } from '../../lib/settingsStore.js';

export function useBootstrap({ setSettings, setSource, setTarget, setAlternatives, setHealth, pairTouchedRef }) {
  useEffect(() => {
    (async () => {
      const saved = await loadSavedSettings().catch(() => null);
      let defaults = { ...FALLBACK_SETTINGS };
      try {
        const response = await chrome.runtime.sendMessage({ type: 'config' });
        if (response?.ok && response.data?.defaults) {
          defaults = { ...defaults, ...response.data.defaults };
        }
      } catch {
        // Keep fallback defaults.
      }

      const base = saved ? { ...defaults, ...saved } : defaults;
      setSettings(base);
      setAlternatives(base.alternativesCount);

      const pair = await loadLastPair();
      if (!pairTouchedRef?.current) {
        setSource(pair?.source ?? base.sourceLang);
        setTarget(pair?.target ?? base.targetLang);
      }

      try {
        const response = await chrome.runtime.sendMessage({ type: 'health' });
        if (response?.ok) setHealth(response.data);
      } catch {
        // Health checks are optional in the extension.
      }
    })();
  }, [setAlternatives, setHealth, setSettings, setSource, setTarget, pairTouchedRef]);
}
