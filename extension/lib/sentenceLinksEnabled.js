import { FALLBACK_SETTINGS } from 'shared/settings';

export function sentenceLinksEnabled(raw) {
  if (!raw) return FALLBACK_SETTINGS.interceptSentenceLinks;
  try {
    return JSON.parse(raw).interceptSentenceLinks !== false;
  } catch {
    return FALLBACK_SETTINGS.interceptSentenceLinks;
  }
}
