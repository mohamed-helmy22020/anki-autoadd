import { createChromeStorageAdapter } from 'shared/storage';
import {
  FALLBACK_SETTINGS,
  loadStoredSettings,
  storeSettings,
  normalizeDraft,
  validateSettings,
} from 'shared/settings';
import { clearRecentWords, clearTranslationCache, clearExtras } from 'shared/storage';

const storage = createChromeStorageAdapter();

export async function loadSettings() {
  const stored = await loadStoredSettings(storage);
  return stored ? { ...FALLBACK_SETTINGS, ...stored } : { ...FALLBACK_SETTINGS };
}

export async function saveSettings(draft) {
  const settings = normalizeDraft(draft);
  const error = validateSettings(settings);
  if (error) return { ok: false, error, settings };
  await storeSettings(storage, settings);
  return { ok: true, error: null, settings };
}

export async function clearRecent() {
  await clearRecentWords(storage);
}

export async function clearCache() {
  await clearTranslationCache(storage);
}

export async function clearCustomTranslations() {
  await clearExtras(storage);
}
