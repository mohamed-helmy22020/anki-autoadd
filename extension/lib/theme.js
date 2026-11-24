import { createChromeStorageAdapter } from 'shared/storage';
import { loadTheme, storeTheme, resolveTheme, systemTheme } from 'shared/theme';

const storage = createChromeStorageAdapter();

export async function getExtensionTheme() {
  let stored = await loadTheme(storage);
  if ((stored !== 'light' && stored !== 'dark') && typeof localStorage !== 'undefined') {
    // Migrate the theme previously stored by the options page.
    const legacy = loadTheme();
    if (legacy === 'light' || legacy === 'dark') {
      stored = legacy;
      await storeTheme(storage, legacy);
    }
  }
  return resolveTheme(stored, systemTheme());
}

export async function setExtensionTheme(theme) {
  await storeTheme(storage, theme);
}
