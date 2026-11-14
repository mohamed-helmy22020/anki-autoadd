export const LANGUAGES = [
  { code: 'ar', name: 'Arabic' },
  { code: 'zh', name: 'Chinese' },
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'ja', name: 'Japanese' },
  { code: 'es', name: 'Spanish' },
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
