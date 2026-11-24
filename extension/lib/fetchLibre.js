import { providerLanguageCode } from 'shared/settings';
import { fetchJson } from './appServer.js';
import { translationCacheKey } from 'shared/storage';

export function libreCacheKey(word, source, target, alternatives) {
  return translationCacheKey({ provider: 'libre', q: word, source, target, alternatives });
}

export function fetchLibre(word, source, target, alternatives) {
  const params = new URLSearchParams({
    q: word,
    source: providerLanguageCode('libre', source),
    target: providerLanguageCode('libre', target),
    alternatives: String(alternatives),
  });
  return fetchJson(`/api/translate?${params}`);
}
