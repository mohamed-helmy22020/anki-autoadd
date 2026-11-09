export class ApiError extends Error {
  constructor(message, status = 0, details = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

async function request(url, options = {}) {
  let response;

  try {
    response = await fetch(url, options);
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError('Could not reach the app server. Is it running?');
  }

  const text = await response.text();
  let data = null;

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      // A non-JSON body means something upstream failed in an unexpected way.
    }
  }

  if (!response.ok) {
    throw new ApiError(
      data?.error || `The request failed with HTTP ${response.status}.`,
      response.status,
      data?.details ?? null,
    );
  }

  return data;
}

const getJson = (url, options) => request(url, options);

export const api = {
  getConfig() {
    return getJson('/api/config');
  },

  health() {
    return getJson('/api/health');
  },

  getLanguages() {
    return getJson('/api/languages');
  },

  translate({ word, source, target, alternatives = 3, signal }) {
    const params = new URLSearchParams({
      q: word,
      source,
      target,
      alternatives: String(alternatives),
    });

    return getJson(`/api/translate?${params}`, { signal });
  },

  getDecks() {
    return getJson('/api/anki/decks');
  },

  getNoteTypes() {
    return getJson('/api/anki/note-types');
  },

  getNoteTypeFields(name) {
    return getJson(`/api/anki/note-types/${encodeURIComponent(name)}/fields`);
  },

  addNote(payload) {
    return request('/api/anki/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  },
};
