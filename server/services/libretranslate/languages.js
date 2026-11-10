import { config } from '../../config/index.js';
import { fetchJson, HttpError } from '../../lib/http.js';

const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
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
    throw new HttpError(
      502,
      `LibreTranslate returned HTTP ${response.status} while listing languages.`,
    );
  }

  if (!Array.isArray(data)) {
    throw new HttpError(502, 'LibreTranslate returned an unexpected language list.');
  }

  languageCache = { data, fetchedAt: Date.now() };
  return data;
}
