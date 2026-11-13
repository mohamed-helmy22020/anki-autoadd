'use client';

import { useEffect, useState } from 'react';
import { api } from '../api/index.js';
import { parseTags } from '../settings/index.js';
import { usePending } from '../context/PendingContext.jsx';

export function useAddNote({ word, settings, notify }) {
  const { enqueue } = usePending();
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
      if (error.status === 0 || error.status === 502) {
        const queued = enqueue({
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
          [text]: { status: 'queued', message: 'Queued for retry when Anki is available.' },
        }));
        if (queued !== false) notify?.('Queued for retry');
        return;
      }

      setAddStates((current) => ({
        ...current,
        [text]: {
          status: error.status === 409 ? 'duplicate' : 'error',
          message: error.message,
        },
      }));
    }
  };

  const addCustom = async (front, back, key) => {
    const stateKey = key ?? back;

    setAddStates((current) => ({ ...current, [stateKey]: { status: 'loading' } }));

    try {
      const created = await api.addNote({
        word: front,
        translation: back,
        deck: settings.deck,
        noteType: settings.noteType,
        frontField: settings.frontField,
        backField: settings.backField,
        tags: parseTags(settings.tags),
      });

      setAddStates((current) => ({
        ...current,
        [stateKey]: { status: 'added', noteId: created.noteId },
      }));
      notify('Added to Anki');
      return created;
    } catch (error) {
      if (error.status === 0 || error.status === 502) {
        const queued = enqueue({
          word: front,
          translation: back,
          deck: settings.deck,
          noteType: settings.noteType,
          frontField: settings.frontField,
          backField: settings.backField,
          tags: parseTags(settings.tags),
        });
        setAddStates((current) => ({
          ...current,
          [stateKey]: { status: 'queued', message: 'Queued for retry when Anki is available.' },
        }));
        if (queued !== false) notify?.('Queued for retry');
        return;
      }

      setAddStates((current) => ({
        ...current,
        [stateKey]: {
          status: error.status === 409 ? 'duplicate' : 'error',
          message: error.message,
        },
      }));
      throw error;
    }
  };

  return { addStates, addTranslation, addCustom };
}
