export function languageName(languages, code) {
  if (code === 'auto') return 'Detected language';
  return languages.find((language) => language.code === code)?.name || code;
}
