'use client';

import { useState } from 'react';
import { PlusIcon } from '../ui/icons/index.js';

export function ManualTranslation({ existing, onAdd }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');

  const close = () => {
    setOpen(false);
    setDraft('');
    setError('');
  };

  const submit = (event) => {
    event.preventDefault();
    const value = draft.trim();

    if (!value) {
      setError('Type a translation first.');
      return;
    }

    if (existing.includes(value)) {
      setError('That translation is already in the list.');
      return;
    }

    onAdd(value);
    close();
  };

  if (!open) {
    return (
      <button type="button" className="add-card" onClick={() => setOpen(true)}>
        <span className="add-card-icon">
          <PlusIcon className="icon" />
        </span>
        <span>Add another translation</span>
      </button>
    );
  }

  return (
    <form className="manual-card" onSubmit={submit}>
      <label htmlFor="manual-translation">Your own translation</label>
      <div className="manual-row">
        <input
          id="manual-translation"
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value);
            setError('');
          }}
          placeholder="Type the translation you prefer…"
          dir="auto"
          autoFocus
        />
        <button type="submit" className="button button-primary" disabled={!draft.trim()}>
          Add
        </button>
        <button type="button" className="button button-ghost" onClick={close}>
          Cancel
        </button>
      </div>
      {error && <p className="field-error">{error}</p>}
    </form>
  );
}
