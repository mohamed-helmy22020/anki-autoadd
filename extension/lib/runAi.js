import { runCachedProvider } from './cachedProvider.js';
import { fetchJson } from './appServer.js';
import { translationCacheKey } from 'shared/storage';

export function aiCacheKey(word, source, target, provider, model, baseUrl) {
  return translationCacheKey({
    provider: 'ai',
    q: word,
    source,
    target,
    aiProvider: provider,
    model,
    baseUrl,
  });
}

export function fetchAi(word, source, target, provider, model, baseUrl, encryptedKey) {
  return fetchJson('/api/ai-translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      q: word,
      source,
      target,
      provider,
      model,
      baseUrl,
      encryptedKey,
    }),
  });
}

export function runAi(word, source, target, provider, model, baseUrl, encryptedKey) {
  return runCachedProvider({
    key: aiCacheKey(word, source, target, provider, model, baseUrl),
    fetcher: () => fetchAi(word, source, target, provider, model, baseUrl, encryptedKey),
  });
}
