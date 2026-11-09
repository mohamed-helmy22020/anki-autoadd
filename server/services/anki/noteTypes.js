import { rpc } from './rpc.js';

export async function listNoteTypes({ timeout = 15000 } = {}) {
  const noteTypes = await rpc('noteTypes.list', {}, { timeout });

  return noteTypes
    .map((noteType) => ({ id: noteType.id, name: noteType.name }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export async function getNoteTypeFields(name, { timeout = 15000 } = {}) {
  const noteType = await rpc('noteTypes.get', { noteType: { name } }, { timeout });

  return (noteType?.fields ?? []).map((field) => field.name);
}
