export const LANGUAGES = [
  {
    code: 'ar',
    name: 'Arabic',
    providers: { libre: 'ar', google: 'ar', bing: 'ar' },
  },
  {
    code: 'arz',
    name: 'Arabic (Egyptian)',
    providers: { libre: 'ar', google: 'ar', bing: 'arz' },
  },
  {
    code: 'zh',
    name: 'Chinese',
    providers: { libre: 'zh', google: 'zh-CN', bing: 'zh-Hans' },
  },
  {
    code: 'zh-Hans',
    name: 'Chinese (Simplified)',
    providers: { libre: 'zh', google: 'zh-CN', bing: 'zh-Hans' },
  },
  {
    code: 'zh-Hant',
    name: 'Chinese (Traditional)',
    providers: { libre: 'zh', google: 'zh-TW', bing: 'zh-Hant' },
  },
  {
    code: 'en',
    name: 'English',
    providers: { libre: 'en', google: 'en', bing: 'en' },
  },
  {
    code: 'fr',
    name: 'French',
    providers: { libre: 'fr', google: 'fr', bing: 'fr' },
  },
  {
    code: 'de',
    name: 'German',
    providers: { libre: 'de', google: 'de', bing: 'de' },
  },
  {
    code: 'ja',
    name: 'Japanese',
    providers: { libre: 'ja', google: 'ja', bing: 'ja' },
  },
  {
    code: 'es',
    name: 'Spanish',
    providers: { libre: 'es', google: 'es', bing: 'es' },
  },
];

export const SOURCE_LANGUAGES = [
  { code: 'auto', name: 'Detect language', providers: { libre: 'auto', google: 'auto', bing: 'auto' } },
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

export function providerLanguageCode(provider, code) {
  if (!code) return code;
  const language = SOURCE_LANGUAGES.find((item) => item.code === code);
  return language?.providers?.[provider] ?? code;
}
