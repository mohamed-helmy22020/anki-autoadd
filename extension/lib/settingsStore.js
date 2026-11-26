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

export async function loadSavedSettings() {
  return loadStoredSettings(storage);
}

export async function loadSettings() {
  const stored = await loadStoredSettings(storage);
  return stored ? { ...FALLBACK_SETTINGS, ...stored } : { ...FALLBACK_SETTINGS };
}

export async function saveSettings(draft) {
  const settings = normalizeDraft(draft);
  const error = validateSettings(settings);
  if (error) return { ok: false, error, settings };

  const trimmed = String(settings.aiApiKey ?? '').trim();
  let toStore = settings;
  if (trimmed && !trimmed.startsWith('enc:v1:')) {
    const response = await chrome.runtime.sendMessage({ type: 'encrypt-ai-key', apiKey: trimmed });
    if (!response?.ok) {
      return { ok: false, error: 'AI key encryption failed. AI encryption is not available.', settings };
    }
    toStore = { ...settings, aiApiKey: response.data?.encryptedKey ?? '' };
  } else if (!trimmed) {
    toStore = { ...settings, aiApiKey: '' };
  }

  await storeSettings(storage, toStore);
  return { ok: true, error: null, settings: toStore };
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
