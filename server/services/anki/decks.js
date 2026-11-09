import { rpc } from './rpc.js';

export async function listDecks({ timeout = 15000 } = {}) {
  const decks = await rpc('decks.list', {}, { timeout });

  return decks
    .map((deck) => ({ id: deck.id, name: deck.name, kind: deck.kind }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
