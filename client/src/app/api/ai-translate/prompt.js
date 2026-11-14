import { LANGUAGES } from '../../../settings/languages.js';

export const SYSTEM_PROMPT =
  'You are a professional translator. Return only the translated text, without quotes, explanations, or the original.';

function languageLabel(code) {
  if (!code || code === 'auto') return 'the original language';
  return LANGUAGES.find((language) => language.code === code)?.name || code;
}

export function buildPrompt(sentence, source, target) {
  return `"${sentence}"

Above, you see a text in ${languageLabel(source)}. Please translate it to ${languageLabel(target)}. Do not print the original text, just the translation. 

Follow the following instructions: 

Ensure the translation accurately reflects the original text’s meaning. 
The translation should have correct grammar, including proper sentence structure, verb conjugation, punctuation, and the correct use of articles. 
The translation should read naturally and fluently as if originally written in the target language. Avoid awkward phrasing or literal translations that sound unnatural. 
Pay special attention to proper nouns and specific terms. Names of people, places, organizations, and other terms that should not be translated must be handled with care to maintain their original meaning and recognition. 
Ensure that the translation maintains the original text’s tone and style."`;
}

export function cleanTranslation(value) {
  let text = String(value ?? '').trim();
  text = text.replace(/^```(?:\w+)?\s*/, '').replace(/\s*```$/, '').trim();
  if (
    (text.startsWith('"') && text.endsWith('"')) ||
    (text.startsWith('“') && text.endsWith('”'))
  ) {
    text = text.slice(1, -1).trim();
  }
  return text;
}
