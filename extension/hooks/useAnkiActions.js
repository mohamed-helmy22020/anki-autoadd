import { useState } from 'react';
import { buildNotePayload, validateNoteValues } from '../lib/notePayload.js';
import { enqueuePendingItem } from '../lib/pendingStore.js';

export function useAnkiActions(word, settings, notify) {
  const [addStates, setAddStates] = useState({});

  async function addNote(wordValue, translationValue, key) {
    const stateKey = key ?? translationValue;
    setAddStates((current) => ({ ...current, [stateKey]: { status: 'adding' } }));

    const payload = buildNotePayload({ word: wordValue, translation: translationValue, settings });

    const response = await chrome.runtime.sendMessage({ type: 'add-note', payload });
    if (response?.ok) {
      setAddStates((current) => ({
        ...current,
        [stateKey]: { status: 'added', noteId: response.data?.noteId },
      }));
      notify?.('Added to Anki');
      return response.data;
    }

    if (response?.status === 409) {
      setAddStates((current) => ({
        ...current,
        [stateKey]: { status: 'duplicate', message: response.error },
      }));
      return null;
    }

    if (response?.status === 0 || response?.status === 502) {
      await enqueuePendingItem(payload);
      setAddStates((current) => ({
        ...current,
        [stateKey]: { status: 'retry', message: 'Queued for retry when Anki is available.' },
      }));
      notify?.('Queued for retry');
      return null;
    }

    setAddStates((current) => ({
      ...current,
      [stateKey]: { status: 'retry', message: response?.error || 'Failed to add to Anki.' },
    }));
    return null;
  }

  async function addTranslation(text) {
    return addNote(word, text, text);
  }

  async function addCustom(front, back, key) {
    const error = validateNoteValues(front, back);
    if (error) throw new Error(error);
    return addNote(front, back, key ?? back);
  }

  return { addStates, addTranslation, addCustom };
}
