import { config } from '../config.js';
import { fetchJson, HttpError } from '../lib/http.js';

const CACHE_TTL_MS = 5 * 60 * 1000;
let languageCache = { data: null, fetchedAt: 0 };

export async function listLanguages({ force = false, timeout = 15000 } = {}) {
  const cacheIsFresh =
    languageCache.data && Date.now() - languageCache.fetchedAt < CACHE_TTL_MS;

  if (!force && cacheIsFresh) {
    return languageCache.data;
  }

  const { response, data } = await fetchJson(`${config.libreTranslate.url}/languages`, {
    timeout,
    service: 'LibreTranslate',
  });

  if (!response.ok) {
    throw new HttpError(502, `LibreTranslate returned HTTP ${response.status} while listing languages.`);
  }

  if (!Array.isArray(data)) {
    throw new HttpError(502, 'LibreTranslate returned an unexpected language list.');
  }

  languageCache = { data, fetchedAt: Date.now() };
  return data;
}

export async function translate({ q, source, target, alternatives = 3 }) {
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
      typeof data?.error === 'string' ? data.error : `LibreTranslate returned HTTP ${response.status}.`;
    throw new HttpError(response.status >= 500 ? 502 : 400, message);
  }

  const translatedText = typeof data?.translatedText === 'string' ? data.translatedText.trim() : '';
  if (!translatedText) {
    throw new HttpError(502, 'LibreTranslate did not return a translation.');
  }

  // LibreTranslate may include the main translation in the alternatives list
  // and may repeat entries. Keep the list short and distinct.
  const seen = new Set([translatedText]);
  const uniqueAlternatives = [];

  for (const candidate of Array.isArray(data.alternatives) ? data.alternatives : []) {
    const value = typeof candidate === 'string' ? candidate.trim() : '';
    if (!value || seen.has(value)) continue;

    seen.add(value);
    uniqueAlternatives.push(value);

    if (uniqueAlternatives.length >= alternatives) break;
  }

  return {
    translatedText,
    alternatives: uniqueAlternatives,
    detectedLanguage: data.detectedLanguage ?? null,
  };
}
