import { config } from '../config.js';
import { fetchJson, HttpError } from '../lib/http.js';

let requestId = 0;

async function rpc(method, params = {}, { timeout = 15000 } = {}) {
  const headers = { 'Content-Type': 'application/json' };

  if (config.ankiConnect.apiKey) {
    headers.Authorization = `Bearer ${config.ankiConnect.apiKey}`;
  }

  const { response, data } = await fetchJson(`${config.ankiConnect.url}/api/v1`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: String(++requestId),
      method,
      params,
    }),
    timeout,
    service: 'Anki-Connect',
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new HttpError(502, 'Anki-Connect rejected the configured API key.');
    }
    if (response.status === 403) {
      throw new HttpError(502, 'Anki-Connect rejected the request origin.');
    }
    throw new HttpError(502, `Anki-Connect returned HTTP ${response.status}.`);
  }

  if (data?.error) {
    throw new HttpError(
      502,
      `Anki-Connect: ${data.error.message || 'unknown error'}`,
      { type: data.error.data?.type ?? null },
    );
  }

  return data?.result;
}

export async function listDecks({ timeout = 15000 } = {}) {
  const decks = await rpc('decks.list', {}, { timeout });

  return decks
    .map((deck) => ({ id: deck.id, name: deck.name, kind: deck.kind }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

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

const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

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
