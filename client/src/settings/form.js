export function normalizeDraft(draft) {
  return {
    sourceLang: draft.sourceLang.trim(),
    targetLang: draft.targetLang.trim(),
    deck: draft.deck.trim(),
    noteType: draft.noteType.trim(),
    frontField: draft.frontField.trim(),
    backField: draft.backField.trim(),
    tags: draft.tags.trim(),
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
  return null;
}
