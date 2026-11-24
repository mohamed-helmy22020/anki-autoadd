import { FALLBACK_SETTINGS } from 'shared/settings';

const SETTINGS_KEY = 'anki-autoadd.settings.v1';

export function loadStoredSettings() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;

    return { ...FALLBACK_SETTINGS, ...parsed };
  } catch {
    return null;
  }
}

export function storeSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Storage can be unavailable (private mode); settings still work for this tab.
  }
}
