import { useEffect, useState } from 'react';
import { SETTINGS_KEY } from 'shared/storage';
import { sentenceLinksEnabled } from '../../lib/sentenceLinksEnabled.js';
import { storeSentenceLinksSetting } from '../../lib/storeSentenceLinksSetting.js';

export function useSentenceLinkToggle() {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const items = await chrome.storage.local.get(SETTINGS_KEY);
        setEnabled(sentenceLinksEnabled(items?.[SETTINGS_KEY]));
      } catch {
        // Keep the default when storage is unavailable.
      }
    })();
  }, []);

  async function toggle(next) {
    setEnabled(next);
    try {
      await storeSentenceLinksSetting(next);
    } catch {
      setEnabled(!next);
    }
  }

  return { enabled, toggle };
}
