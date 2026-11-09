import { fetchJson, HttpError } from '../../lib/http.js';
import { parseGoogleTranslation } from './parse.js';

export async function translate({ q, source, target }) {
  const url =
    'https://translate.googleapis.com/translate_a/single' +
    `?client=gtx&sl=${encodeURIComponent(source)}` +
    `&tl=${encodeURIComponent(target)}&dt=t&q=${encodeURIComponent(q)}`;

  const { response, data } = await fetchJson(url, { service: 'Google Translate' });

  if (!response.ok) {
    throw new HttpError(
      response.status >= 500 ? 502 : 400,
      `Google Translate returned HTTP ${response.status}.`,
    );
  }

  const translatedText = parseGoogleTranslation(data);
  if (!translatedText) {
    throw new HttpError(502, 'Google Translate did not return a translation.');
  }

  return { translatedText };
}
