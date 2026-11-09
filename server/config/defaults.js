const splitTags = (value) =>
  (value || '')
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);

export function buildDefaults(env = process.env) {
  return {
    sourceLang: env.DEFAULT_SOURCE_LANG || 'en',
    targetLang: env.DEFAULT_TARGET_LANG || 'ar',
    deck: env.DEFAULT_DECK || 'Default',
    noteType: env.DEFAULT_NOTE_TYPE || 'Basic',
    frontField: env.DEFAULT_FRONT_FIELD || 'Front',
    backField: env.DEFAULT_BACK_FIELD || 'Back',
    tags: splitTags(env.DEFAULT_TAGS || 'anki-autoadd'),
  };
}
