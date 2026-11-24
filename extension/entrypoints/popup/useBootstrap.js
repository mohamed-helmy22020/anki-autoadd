import { useEffect } from 'react';
import { FALLBACK_SETTINGS } from 'shared/settings';
import { loadLastPair } from '../../lib/persist.js';

export function useBootstrap({ setSettings, setSource, setTarget, setAlternatives, setHealth }) {
  useEffect(() => {
    (async () => {
      try {
        const response = await chrome.runtime.sendMessage({ type: 'config' });
        if (response?.ok && response.data?.defaults) {
          const merged = { ...FALLBACK_SETTINGS, ...response.data.defaults };
          setSettings(merged);
          setSource(merged.sourceLang);
          setTarget(merged.targetLang);
          setAlternatives(merged.alternativesCount);
        }
      } catch {
        // Keep fallback settings.
      }

      const pair = await loadLastPair();
      if (pair) {
        setSource(pair.source);
        setTarget(pair.target);
      }

      try {
        const response = await chrome.runtime.sendMessage({ type: 'health' });
        if (response?.ok) setHealth(response.data);
      } catch {
        // Ignore health failures.
      }
    })();
  }, [setSettings, setSource, setTarget, setAlternatives, setHealth]);
}
