'use client';

import { useCallback } from 'react';
import { storeSettings } from '../settings/index.js';
import { encryptKeyForRequest, isEncryptedAiKey } from '../api/aiKey.js';

export function useSaveSettings({ settings, setSettings, setSettingsOpen, notify }) {
  const save = useCallback(
    async (next) => {
      const trimmed = String(next.aiApiKey ?? '').trim();
      let toStore = next;
      if (trimmed && !isEncryptedAiKey(trimmed)) {
        try {
          toStore = { ...next, aiApiKey: await encryptKeyForRequest(trimmed) };
        } catch (error) {
          notify(error?.message || 'AI encryption is not available.');
          return;
        }
      } else if (!trimmed) {
        toStore = { ...next, aiApiKey: settings?.aiApiKey ?? '' };
      }
      setSettings(toStore);
      storeSettings(toStore);
      setSettingsOpen(false);
      notify('Settings saved');
    },
    [settings, setSettings, setSettingsOpen, notify],
  );

  return save;
}
