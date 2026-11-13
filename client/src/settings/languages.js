export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'ar', name: 'Arabic' },
];

export const SOURCE_LANGUAGES = [
  { code: 'auto', name: 'Detect language' },
  ...LANGUAGES,
];

export const TARGET_LANGUAGES = LANGUAGES;

export const DEFAULT_SOURCE = 'auto';
export const DEFAULT_TARGET = 'ar';

const SOURCE_CODES = new Set(SOURCE_LANGUAGES.map((language) => language.code));
const TARGET_CODES = new Set(TARGET_LANGUAGES.map((language) => language.code));

export function isSourceLanguage(code) {
  return SOURCE_CODES.has(code);
}

export function isTargetLanguage(code) {
  return TARGET_CODES.has(code);
}
