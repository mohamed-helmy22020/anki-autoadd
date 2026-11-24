'use client';

import { useEffect, useState } from 'react';
import { useDialogLifecycle } from '../hooks/useDialogLifecycle.js';
import { CloseIcon } from './icons/index.js';
import { EditNoteDialogForm } from './EditNoteDialogForm.jsx';

export function EditNoteDialog({ open, onClose, initialFront, initialBack, onSubmit }) {
  const [front, setFront] = useState(initialFront);
  const [back, setBack] = useState(initialBack);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useDialogLifecycle(open, onClose);

  useEffect(() => {
    if (!open) return;
    setFront(initialFront);
    setBack(initialBack);
    setError('');
    setSubmitting(false);
  }, [open, initialFront, initialBack]);

  if (!open) return null;

  const submit = async (event) => {
    event.preventDefault();
    const trimmedFront = front.trim();
    const trimmedBack = back.trim();

    if (!trimmedFront || !trimmedBack) {
      setError('Both fields are required.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await onSubmit(trimmedFront, trimmedBack);
      onClose();
    } catch (err) {
      setError(err?.message || 'Could not add the note.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="edit-note-title">
        <div className="modal-header">
          <div>
            <p className="eyebrow">Edit before adding</p>
            <h2 id="edit-note-title">Edit note</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close">
            <CloseIcon className="icon" />
          </button>
        </div>

        <EditNoteDialogForm
          front={front}
          back={back}
          error={error}
          submitting={submitting}
          onFrontChange={(value) => {
            setFront(value);
            setError('');
          }}
          onBackChange={(value) => {
            setBack(value);
            setError('');
          }}
          onSubmit={submit}
          onClose={onClose}
        />
      </div>
    </div>
  );
}
