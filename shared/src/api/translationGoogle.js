import { request } from './request.js';
import { providerLanguageCode } from '../settings/languages.js';
import { translationCacheKey, getCachedTranslation, setCachedTranslation } from './translationCache.js';

export async function translateGoogle({ word, source, target, signal }) {
  const providerSource = providerLanguageCode('google', source);
  const providerTarget = providerLanguageCode('google', target);
  const key = translationCacheKey({ provider: 'google', q: word, source, target });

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
  });

  const result = await request(`/api/google-translate?${params}`, { signal });
  setCachedTranslation(key, result);
  return result;
}
