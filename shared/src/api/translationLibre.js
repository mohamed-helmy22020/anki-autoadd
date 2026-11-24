import { request } from './request.js';
import { providerLanguageCode } from '../settings/languages.js';
import { translationCacheKey, getCachedTranslation, setCachedTranslation } from './translationCache.js';

export async function translateLibre({ word, source, target, alternatives = 3, signal }) {
  const providerSource = providerLanguageCode('libre', source);
  const providerTarget = providerLanguageCode('libre', target);
  const key = translationCacheKey({ provider: 'libre', q: word, source, target, alternatives });

  const cached = getCachedTranslation(key);
  if (cached) {
    if (signal?.aborted) {
      throw new DOMException('The operation was aborted.', 'AbortError');
    }
    return cached;
  }

  const params = new URLSearchParams({
    q: word,
    source: providerSource,
    target: providerTarget,
    alternatives: String(alternatives),
  });

  const result = await request(`/api/translate?${params}`, { signal });
  setCachedTranslation(key, result);
  return result;
}
