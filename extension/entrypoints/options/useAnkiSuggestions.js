import { useEffect, useState } from 'react';
import { alignFields } from 'shared/settings';
import { fetchDecks, fetchNoteTypes, fetchNoteFields } from '../../lib/anki.js';

export function useAnkiSuggestions(draft, setDraft) {
  const [decks, setDecks] = useState([]);
  const [noteTypes, setNoteTypes] = useState([]);
  const [fields, setFields] = useState([]);
  const [fieldsState, setFieldsState] = useState({ loading: false, error: '' });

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
    let cancelled = false;
    setFieldsState({ loading: true, error: '' });
    (async () => {
      try {
        const result = await fetchNoteFields(draft.noteType);
        if (cancelled) return;
        const names = result?.fields ?? [];
        setFields(names);
        const aligned = alignFields(names, draft.frontField, draft.backField);
        setDraft((current) => ({ ...current, ...aligned }));
        setFieldsState({ loading: false, error: '' });
      } catch {
        if (!cancelled) {
          setFields([]);
          setFieldsState({ loading: false, error: 'Could not load fields.' });
        }
      }
    })();
    return () => { cancelled = true; };
  }, [draft?.noteType]);

  return { decks, noteTypes, fields, fieldsState };
}
