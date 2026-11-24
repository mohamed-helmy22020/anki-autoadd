import { request } from './request.js';
import { providerLanguageCode } from '../settings/languages.js';
import {
  getCachedTranslation,
  setCachedTranslation,
  translationCacheKey,
} from '../storage/translationCache.js';

export const translationApi = {
  translate({ word, source, target, alternatives = 3, signal }) {
    const providerSource = providerLanguageCode('libre', source);
    const providerTarget = providerLanguageCode('libre', target);
    const key = translationCacheKey({
      provider: 'libre',
      q: word,
      source,
      target,
      alternatives,
    });

    const cached = getCachedTranslation(key);
    if (cached) {
      if (signal?.aborted) {
        throw new DOMException('The operation was aborted.', 'AbortError');
      }
      return Promise.resolve(cached);
    }

    const params = new URLSearchParams({
      q: word,
      source: providerSource,
      target: providerTarget,
      alternatives: String(alternatives),
    });

    return request(`/api/translate?${params}`, { signal }).then((result) => {
      setCachedTranslation(key, result);
      return result;
    });
  },

  googleTranslate({ word, source, target, signal }) {
    const providerSource = providerLanguageCode('google', source);
    const providerTarget = providerLanguageCode('google', target);
    const key = translationCacheKey({ provider: 'google', q: word, source, target });

    const cached = getCachedTranslation(key);
    if (cached) {
      if (signal?.aborted) {
        throw new DOMException('The operation was aborted.', 'AbortError');
      }
      return Promise.resolve(cached);
    }

    const params = new URLSearchParams({
      q: word,
      source: providerSource,
      target: providerTarget,
    });

    return request(`/api/google-translate?${params}`, { signal }).then((result) => {
      setCachedTranslation(key, result);
      return result;
    });
  },

  bingTranslate({ word, source, target, signal }) {
    const providerSource = providerLanguageCode('bing', source);
    const providerTarget = providerLanguageCode('bing', target);
    const key = translationCacheKey({ provider: 'bing', q: word, source, target });

    const cached = getCachedTranslation(key);
    if (cached) {
      if (signal?.aborted) {
        throw new DOMException('The operation was aborted.', 'AbortError');
      }
      return Promise.resolve(cached);
    }

    const params = new URLSearchParams({
      q: word,
      source: providerSource,
      target: providerTarget,
    });

    return request(`/api/bing-translate?${params}`, { signal }).then((result) => {
      setCachedTranslation(key, result);
      return result;
    });
  },

  aiTranslate({ word, source, target, signal, provider, model, baseUrl, apiKey }) {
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
      return Promise.resolve(cached);
    }

    return request('/api/ai-translate', {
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
    }).then((result) => {
      setCachedTranslation(key, result);
      return result;
    });
  },

  aiModels({ provider, baseUrl, apiKey, signal }) {
    return request('/api/ai-models', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ provider, baseUrl, encryptedKey: apiKey }),
      signal,
    });
  },
};
