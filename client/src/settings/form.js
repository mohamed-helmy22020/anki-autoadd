export function normalizeDraft(draft) {
  const rate = Number(draft.speechRate);
  const pitch = Number(draft.speechPitch);
  const volume = Number(draft.speechVolume);
  const alternatives = Number(draft.alternativesCount);
  const aiProvider = draft.aiProvider === 'openai' ? 'openai' : 'ollama';
  const aiModel = String(draft.aiModel ?? '').trim() || (aiProvider === 'openai' ? 'gpt-4o-mini' : 'llama3.2');
  const aiBaseUrl =
    String(draft.aiBaseUrl ?? '').trim() ||
    (aiProvider === 'openai' ? 'https://api.openai.com/v1' : 'http://localhost:11434');

  return {
    sourceLang: draft.sourceLang.trim(),
    targetLang: draft.targetLang.trim(),
    deck: draft.deck.trim(),
    noteType: draft.noteType.trim(),
    frontField: draft.frontField.trim(),
    backField: draft.backField.trim(),
    tags: draft.tags.trim(),
    mainTranslationProvider:
      draft.mainTranslationProvider === 'google'
        ? 'google'
        : draft.mainTranslationProvider === 'bing'
          ? 'bing'
          : draft.mainTranslationProvider === 'ai'
            ? 'ai'
            : 'libre',
    providers: {
      libre: Boolean(draft.providers?.libre ?? true),
      google: Boolean(draft.providers?.google ?? true),
      bing: Boolean(draft.providers?.bing ?? true),
      ai: Boolean(draft.providers?.ai ?? false),
    },
    alternativesCount: Number.isFinite(alternatives)
      ? Math.min(Math.max(Math.round(alternatives), 0), 5)
      : 3,
    speechRate: Number.isFinite(rate) ? Math.min(Math.max(rate, 0.5), 2) : 1,
    speechPitch: Number.isFinite(pitch) ? Math.min(Math.max(pitch, 0), 2) : 1,
    speechVolume: Number.isFinite(volume) ? Math.min(Math.max(volume, 0), 1) : 1,
    sourceVoice: String(draft.sourceVoice ?? '').trim(),
    targetVoice: String(draft.targetVoice ?? '').trim(),
    aiProvider,
    aiModel,
    aiBaseUrl,
    aiApiKey: String(draft.aiApiKey ?? '').trim(),
  };
}

export function validateSettings(settings) {
  if (!settings.sourceLang || !settings.targetLang) {
    return 'Choose both languages.';
  }
  if (settings.sourceLang === settings.targetLang) {
    return 'The source and target languages must be different.';
  }
  if (!settings.deck) {
    return 'Deck name is required.';
  }
  if (!settings.noteType) {
    return 'Note type is required.';
  }
  if (!settings.frontField || !settings.backField) {
    return 'Both note fields are required.';
  }
  if (settings.frontField === settings.backField) {
    return 'The front and back fields must be different.';
  }
  if (!['libre', 'google', 'bing', 'ai'].includes(settings.mainTranslationProvider)) {
    return 'Choose a main translation provider.';
  }
  const enabledProviders = ['libre', 'google', 'bing', 'ai'].filter(
    (key) => settings.providers?.[key] ?? true,
  );
  if (enabledProviders.length === 0) {
    return 'Enable at least one translation provider.';
  }
  const alternatives = Number(settings.alternativesCount);
  if (!Number.isInteger(alternatives) || alternatives < 0 || alternatives > 5) {
    return 'Number of alternatives must be between 0 and 5.';
  }
  const rate = Number(settings.speechRate);
  const pitch = Number(settings.speechPitch);
  const volume = Number(settings.speechVolume);
  if (!Number.isFinite(rate) || rate < 0.5 || rate > 2) {
    return 'Speech rate must be between 0.5 and 2.';
  }
  if (!Number.isFinite(pitch) || pitch < 0 || pitch > 2) {
    return 'Speech pitch must be between 0 and 2.';
  }
  if (!Number.isFinite(volume) || volume < 0 || volume > 1) {
    return 'Speech volume must be between 0 and 1.';
  }
  return null;
}
