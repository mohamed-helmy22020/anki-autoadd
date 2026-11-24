export async function fetchDecks() {
  const response = await chrome.runtime.sendMessage({ type: 'anki-decks' });
  if (!response?.ok) throw new Error(response?.error || 'Failed to load decks.');
  return response.data;
}

export async function fetchNoteTypes() {
  const response = await chrome.runtime.sendMessage({ type: 'anki-note-types' });
  if (!response?.ok) throw new Error(response?.error || 'Failed to load note types.');
  return response.data;
}

export async function fetchNoteFields(name) {
  const response = await chrome.runtime.sendMessage({ type: 'anki-fields', name });
  if (!response?.ok) throw new Error(response?.error || 'Failed to load fields.');
  return response.data;
}
