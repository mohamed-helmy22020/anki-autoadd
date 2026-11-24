import { useEffect, useState } from 'react';
import { alignFields } from 'shared/settings';
import { fetchDecks, fetchNoteTypes, fetchNoteFields } from '../../lib/anki.js';

export function useAnkiSuggestions(draft, setDraft) {
  const [decks, setDecks] = useState([]);
  const [noteTypes, setNoteTypes] = useState([]);
  const [fields, setFields] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        setDecks(await fetchDecks());
        setNoteTypes(await fetchNoteTypes());
      } catch {
        // Anki may be unavailable.
      }
    })();
  }, []);

  useEffect(() => {
    if (!draft?.noteType) return;
    (async () => {
      try {
        const result = await fetchNoteFields(draft.noteType);
        const names = result?.fields ?? [];
        setFields(names);
        const aligned = alignFields(names, draft.frontField, draft.backField);
        setDraft((current) => ({ ...current, ...aligned }));
      } catch {
        setFields([]);
      }
    })();
  }, [draft?.noteType]);

  return { decks, noteTypes, fields };
}
