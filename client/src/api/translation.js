import { request } from './request.js';

export const translationApi = {
  getLanguages() {
    return request('/api/languages');
  },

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
};
