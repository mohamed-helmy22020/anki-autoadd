'use client';

import { useEffect, useState } from 'react';
import { useDialogLifecycle } from '../../hooks/useDialogLifecycle.js';
import { CloseIcon } from '../ui/icons/index.js';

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

        <form className="settings-form" onSubmit={submit}>
          <label className="field">
            <span>Front</span>
            <input
              value={front}
              onChange={(event) => {
                setFront(event.target.value);
                setError('');
              }}
              dir="auto"
              autoFocus
            />
          </label>

          <label className="field">
            <span>Back</span>
            <input
              value={back}
              onChange={(event) => {
                setBack(event.target.value);
                setError('');
              }}
              dir="auto"
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <footer className="modal-footer">
            <button type="button" className="button button-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="button button-primary" disabled={submitting}>
              {submitting ? 'Adding…' : 'Add to Anki'}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
