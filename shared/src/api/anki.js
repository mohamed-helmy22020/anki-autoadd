import { request } from './request.js';

export const ankiApi = {
  getDecks() {
    return request('/api/anki/decks');
  },

  getNoteTypes() {
    return request('/api/anki/note-types');
  },

  getNoteTypeFields(name) {
    return request(`/api/anki/note-types/${encodeURIComponent(name)}/fields`);
  },

  addNote(payload) {
    return request('/api/anki/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  },
};
