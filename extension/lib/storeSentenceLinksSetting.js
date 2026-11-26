import { SETTINGS_KEY } from 'shared/storage';

export async function storeSentenceLinksSetting(enabled) {
  const items = await chrome.storage.local.get(SETTINGS_KEY);
  let settings = {};
  try {
    const parsed = JSON.parse(items?.[SETTINGS_KEY] || '{}');
    if (parsed && typeof parsed === 'object') settings = parsed;
  } catch {
    // Replace unusable stored settings with just this preference.
  }
  await chrome.storage.local.set({
    [SETTINGS_KEY]: JSON.stringify({ ...settings, interceptSentenceLinks: enabled }),
  });
}
