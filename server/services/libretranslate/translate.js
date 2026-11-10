import { config } from '../../config/index.js';
import { fetchJson, HttpError } from '../../lib/http.js';
import { createCache } from '../../lib/cache.js';
import { uniqueAlternatives } from './alternatives.js';

const cache = createCache();

export async function translate({ q, source, target, alternatives = 3 }) {
  const key = JSON.stringify({ q, source, target, alternatives });

  return cache.get(key, async () => {
    const payload = {
      q,
      source,
      target,
      format: 'text',
      alternatives,
    };

    if (config.libreTranslate.apiKey) {
      payload.api_key = config.libreTranslate.apiKey;
    }

    const { response, data } = await fetchJson(`${config.libreTranslate.url}/translate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      service: 'LibreTranslate',
    });

    if (!response.ok) {
      const message =
        typeof data?.error === 'string'
          ? data.error
          : `LibreTranslate returned HTTP ${response.status}.`;
      throw new HttpError(response.status >= 500 ? 502 : 400, message);
    }

    const translatedText = typeof data?.translatedText === 'string' ? data.translatedText.trim() : '';
    if (!translatedText) {
      throw new HttpError(502, 'LibreTranslate did not return a translation.');
    }

    const candidates = Array.isArray(data.alternatives) ? data.alternatives : [];

    return {
      translatedText,
      alternatives: uniqueAlternatives(translatedText, candidates, alternatives),
      detectedLanguage: data.detectedLanguage ?? null,
    };
  });
}
