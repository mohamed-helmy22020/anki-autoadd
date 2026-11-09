import { escapeHtml } from '../../lib/escapeHtml.js';
import { HttpError } from '../../lib/http.js';
import { rpc } from './rpc.js';

export async function addNote({
  word,
  translation,
  deck,
  noteType,
  frontField,
  backField,
  tags = [],
}) {
  const note = {
    noteType: { name: noteType },
    deck: { name: deck },
    fields: {
      [frontField]: escapeHtml(word),
      [backField]: escapeHtml(translation),
    },
    tags,
  };

  // Validate first so duplicates and field problems get a useful message.
  const validation = await rpc('notes.validate', { note });

  if (validation && validation.valid === false) {
    const duplicateNoteIds = validation.duplicateNoteIds ?? [];

    if (duplicateNoteIds.length > 0) {
      throw new HttpError(409, 'This card already exists in Anki.', { duplicateNoteIds });
    }

    const issues = (validation.issues ?? [])
      .map((issue) => issue.message)
      .filter(Boolean)
      .join(' ');

    throw new HttpError(400, issues || 'Anki rejected this note.');
  }

  return rpc('notes.create', { ...note, duplicates: { allow: false } });
}
