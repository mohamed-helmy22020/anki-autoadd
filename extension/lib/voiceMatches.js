export function voiceMatches(voice, languageCode) {
  const base = String(languageCode ?? '').split('-')[0].toLowerCase();
  const voiceLang = String(voice?.lang ?? '').toLowerCase();
  return !base || voiceLang.startsWith(base);
}
