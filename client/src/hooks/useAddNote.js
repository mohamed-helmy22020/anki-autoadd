import { useEffect, useState } from 'react';
import { api } from '../api/index.js';
import { parseTags } from '../settings/index.js';

export function useAddNote({ word, settings, notify }) {
  const [addStates, setAddStates] = useState({});

  useEffect(() => {
    setAddStates({});
  }, [word]);

  const addTranslation = async (text) => {
    setAddStates((current) => ({ ...current, [text]: { status: 'loading' } }));

    try {
      const created = await api.addNote({
        word,
        translation: text,
        deck: settings.deck,
        noteType: settings.noteType,
        frontField: settings.frontField,
        backField: settings.backField,
        tags: parseTags(settings.tags),
      });

      setAddStates((current) => ({
        ...current,
        [text]: { status: 'added', noteId: created.noteId },
      }));
      notify('Added to Anki');
    } catch (error) {
      setAddStates((current) => ({
        ...current,
        [text]: {
          status: error.status === 409 ? 'duplicate' : 'error',
          message: error.message,
        },
      }));
    }
  };

  return { addStates, addTranslation };
}
