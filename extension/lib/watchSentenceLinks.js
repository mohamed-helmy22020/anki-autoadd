import { SETTINGS_KEY } from 'shared/storage';
import { interceptLookupLinks } from './interceptLookupLinks.js';
import { sentenceLinksEnabled } from './sentenceLinksEnabled.js';

export function watchSentenceLinks(onOpen) {
  let stop = null;

  function sync(raw) {
    if (sentenceLinksEnabled(raw)) {
      stop ??= interceptLookupLinks({ onOpen });
    } else {
      stop?.();
      stop = null;
    }
  }

  try {
    chrome.storage.local.get(SETTINGS_KEY)
      .then((items) => sync(items?.[SETTINGS_KEY]))
      .catch(() => {});
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === 'local' && changes[SETTINGS_KEY]) sync(changes[SETTINGS_KEY].newValue);
    });
  } catch {
    // Stale content script after extension reload.
  }
}
