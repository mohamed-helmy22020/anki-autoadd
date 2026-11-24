import { request } from './request.js';
import { translationCacheKey, getCachedTranslation, setCachedTranslation } from './translationCache.js';

export async function aiTranslate({ word, source, target, signal, provider, model, baseUrl, apiKey }) {
  const key = translationCacheKey({
    provider: 'ai',
    q: word,
    source,
    target,
    aiProvider: provider,
    model,
    baseUrl,
  });

  const cached = getCachedTranslation(key);
  if (cached) {
    if (signal?.aborted) {
      throw new DOMException('The operation was aborted.', 'AbortError');
    }
    return cached;
  }

  const result = await request('/api/ai-translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      q: word,
      source,
      target,
      provider,
      model,
      baseUrl,
      encryptedKey: apiKey,
    }),
    signal,
  });
  setCachedTranslation(key, result);
  return result;
}

export async function aiModels({ provider, baseUrl, apiKey, signal }) {
  return request('/api/ai-models', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ provider, baseUrl, encryptedKey: apiKey }),
    signal,
  });
}
