import { useEffect, useState } from 'react';
import { alignFields } from 'shared/settings';
import { fetchDecks, fetchNoteTypes, fetchNoteFields } from '../../lib/anki.js';

export function useAnkiSuggestions(draft, setDraft) {
  const [decks, setDecks] = useState([]);
  const [noteTypes, setNoteTypes] = useState([]);
  const [fields, setFields] = useState([]);
  const [fieldsState, setFieldsState] = useState({ loading: false, error: '' });
  const noteType = draft?.noteType;

  useEffect(() => {
    (async () => {
      try {
        const [deckList, noteTypeList] = await Promise.all([fetchDecks(), fetchNoteTypes()]);
        setDecks(deckList);
        setNoteTypes(noteTypeList);
      } catch {
        // Anki may be unavailable.
      }
    })();
  }, []);

  useEffect(() => {
    if (!noteType) return;
    let cancelled = false;
    setFieldsState({ loading: true, error: '' });
    (async () => {
      try {
        const result = await fetchNoteFields(noteType);
        if (cancelled) return;
        setFields(result?.fields ?? []);
        setFieldsState({ loading: false, error: '' });
      } catch {
        if (!cancelled) {
          setFields([]);
          setFieldsState({ loading: false, error: 'Could not load fields.' });
        }
      }
    })();
    return () => { cancelled = true; };
  }, [noteType]);

  useEffect(() => {
    if (fields.length === 0) return;
    setDraft((current) => {
      const aligned = alignFields(fields, current.frontField, current.backField);
      if (aligned.frontField === current.frontField && aligned.backField === current.backField) {
        return current;
      }
      return { ...current, ...aligned };
    });
  }, [fields, setDraft]);

  return { decks, noteTypes, fields, fieldsState };
}
