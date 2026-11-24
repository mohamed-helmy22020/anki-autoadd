import { useState } from 'react';
import { useLookup } from '../entrypoints/popup/useLookup.js';
import { useAnkiActions } from './useAnkiActions.js';
import { usePendingQueue } from './usePendingQueue.js';
import { useSavedQueue } from './useSavedQueue.js';
import { parseTags } from 'shared/settings';

export function useLookupActions(initialText = '') {
  const lookup = useLookup(initialText);
  const { text, settings, health, state, extras, manual, setManual, runLookup, translating } = lookup;

  const notify = (message) => {
    if (message) window.alert(message);
  };

  const pending = usePendingQueue(health, notify);
  const anki = useAnkiActions(text, settings, notify);
  const saved = useSavedQueue(notify, pending.enqueue);

  const [editing, setEditing] = useState(null);
  const [pendingOpen, setPendingOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);

  function handleSave(translation) {
    saved.save({
      word: text,
      translation,
      deck: settings.deck,
      noteType: settings.noteType,
      frontField: settings.frontField,
      backField: settings.backField,
      tags: parseTags(settings.tags),
    });
  }

  return {
    lookup,
    text,
    setText: lookup.setText,
    saveManual: lookup.saveManual,
    source: lookup.source,
    setSource: lookup.setSource,
    target: lookup.target,
    setTarget: lookup.setTarget,
    alternatives: lookup.alternatives,
    setAlternatives: lookup.setAlternatives,
    settings,
    health,
    state,
    extras,
    manual,
    setManual,
    runLookup,
    translating,
    pending,
    anki,
    saved,
    editing,
    setEditing,
    pendingOpen,
    setPendingOpen,
    savedOpen,
    setSavedOpen,
    handleSave,
  };
}
