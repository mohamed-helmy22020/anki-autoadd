import { SOURCE_LANGUAGES } from './languageList.js';

export function providerLanguageCode(provider, code) {
  if (!code) return code;
  const language = SOURCE_LANGUAGES.find((item) => item.code === code);
  return language?.providers?.[provider] ?? code;
}
