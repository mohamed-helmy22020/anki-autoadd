import { providerLanguageCode } from 'shared/settings';
import { fetchJson } from './appServer.js';
import { translationCacheKey } from 'shared/storage';

export function googleCacheKey(word, source, target) {
  return translationCacheKey({ provider: 'google', q: word, source, target });
}

export function fetchGoogle(word, source, target) {
  const params = new URLSearchParams({
    q: word,
    source: providerLanguageCode('google', source),
    target: providerLanguageCode('google', target),
  });
  return fetchJson(`/api/google-translate?${params}`);
}
