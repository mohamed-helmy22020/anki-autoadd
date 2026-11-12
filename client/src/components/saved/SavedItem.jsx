'use client';

import { useState } from 'react';
import { CloseIcon } from '../ui/icons/index.js';

export function SavedItem({ item, onSave, onDelete, onAdd, onAddAndDelete }) {
  const [editing, setEditing] = useState(false);
  const [word, setWord] = useState(item.word ?? '');
  const [translation, setTranslation] = useState(item.translation ?? '');
  const [busy, setBusy] = useState(false);

  const save = async () => {
    const trimmedWord = word.trim();
    const trimmedTranslation = translation.trim();
    if (!trimmedWord || !trimmedTranslation) return;
    setBusy(true);
    try {
      await onSave(item.id, { word: trimmedWord, translation: trimmedTranslation });
      setEditing(false);
    } finally {
      setBusy(false);
    }
  };

  if (editing) {
    return (
      <li className="pending-item">
        <div className="pending-edit">
          <input
            value={word}
            onChange={(event) => setWord(event.target.value)}
            dir="auto"
            aria-label="Word"
          />
          <input
            value={translation}
            onChange={(event) => setTranslation(event.target.value)}
            dir="auto"
            aria-label="Translation"
          />
        </div>
        <div className="pending-actions">
          <button type="button" className="button button-primary" onClick={save} disabled={busy}>
            Save
          </button>
          <button type="button" className="button button-ghost" onClick={() => setEditing(false)} disabled={busy}>
            Cancel
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className="pending-item">
      <div className="pending-main">
        <p className="pending-text" dir="auto">
          <strong>{item.word}</strong>
          <span className="pending-arrow"> → </span>
          <span>{item.translation}</span>
        </p>
        <p className="pending-meta">
          {item.deck} · {item.noteType} · {new Date(item.createdAt).toLocaleString()}
        </p>
      </div>
      <div className="pending-actions">
        <button type="button" className="button button-ghost" onClick={() => onAdd(item.id)} disabled={busy}>
          Add to Anki
        </button>
        <button type="button" className="button button-ghost" onClick={() => onAddAndDelete(item.id)} disabled={busy}>
          Add &amp; Delete
        </button>
        <button type="button" className="button button-ghost" onClick={() => setEditing(true)} disabled={busy}>
          Edit
        </button>
        <button
          type="button"
          className="icon-button"
          onClick={() => {
            if (window.confirm('Delete this saved note?')) onDelete(item.id);
          }}
          aria-label="Delete"
          disabled={busy}
        >
          <CloseIcon className="icon" />
        </button>
      </div>
    </li>
  );
}
