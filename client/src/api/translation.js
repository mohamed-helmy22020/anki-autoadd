import { request } from './request.js';

export const translationApi = {
  translate({ word, source, target, alternatives = 3, signal }) {
    const params = new URLSearchParams({
      q: word,
      source,
      target,
      alternatives: String(alternatives),
    });

    return request(`/api/translate?${params}`, { signal });
  },

  googleTranslate({ word, source, target, signal }) {
    const params = new URLSearchParams({
      q: word,
      source,
      target,
    });

    return request(`/api/google-translate?${params}`, { signal });
  },

  bingTranslate({ word, source, target, signal }) {
    const params = new URLSearchParams({
      q: word,
      source,
      target,
    });

    return request(`/api/bing-translate?${params}`, { signal });
  },

  aiTranslate({ word, source, target, signal, provider, model, baseUrl, apiKey }) {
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
        apiKey,
      }),
      signal,
    });
  },
};
