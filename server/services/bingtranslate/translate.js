import { translate as bingTranslate } from 'bing-translate-api';
import { HttpError } from '../../lib/http.js';

export async function translate({ q, source, target }) {
  try {
    const result = await bingTranslate(q, source === 'auto' ? null : source, target);

    if (!result?.translation) {
      throw new HttpError(502, 'Bing Translate did not return a translation.');
    }

    return {
      translatedText: result.translation,
      detectedLanguage: result.language?.from ?? null,
    };
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw new HttpError(502, `Bing Translate failed: ${error.message}`);
  }
}
