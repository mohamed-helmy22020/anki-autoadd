import { parseTags } from 'shared/settings';

export function buildNotePayload({ word, translation, settings }) {
  return {
    word,
    translation,
    deck: settings.deck,
    noteType: settings.noteType,
    frontField: settings.frontField,
    backField: settings.backField,
    tags: parseTags(settings.tags),
  };
}

export function validateNoteValues(front, back) {
  const trimmedFront = String(front ?? '').trim();
  const trimmedBack = String(back ?? '').trim();
  if (!trimmedFront || !trimmedBack) return 'Both fields are required.';
  if (trimmedFront === trimmedBack) return 'The front and back values must be different.';
  return null;
}
