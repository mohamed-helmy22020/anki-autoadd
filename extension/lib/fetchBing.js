import { providerLanguageCode } from 'shared/settings';
import { fetchJson } from './appServer.js';
import { translationCacheKey } from 'shared/storage';

export function bingCacheKey(word, source, target) {
  return translationCacheKey({ provider: 'bing', q: word, source, target });
}

export function fetchBing(word, source, target) {
  const params = new URLSearchParams({
    q: word,
    source: providerLanguageCode('bing', source),
    target: providerLanguageCode('bing', target),
  });
  return fetchJson(`/api/bing-translate?${params}`);
}
