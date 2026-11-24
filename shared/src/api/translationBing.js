import { request } from './request.js';
import { providerLanguageCode } from '../settings/languages.js';
import { translationCacheKey, getCachedTranslation, setCachedTranslation } from './translationCache.js';

export async function translateBing({ word, source, target, signal }) {
  const providerSource = providerLanguageCode('bing', source);
  const providerTarget = providerLanguageCode('bing', target);
  const key = translationCacheKey({ provider: 'bing', q: word, source, target });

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

  const result = await request(`/api/bing-translate?${params}`, { signal });
  setCachedTranslation(key, result);
  return result;
}
