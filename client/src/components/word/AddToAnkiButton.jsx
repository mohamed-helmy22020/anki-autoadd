'use client';

import { CheckIcon, PlusIcon, Spinner } from '../ui/icons/index.js';

const LABELS = {
  idle: 'Add to Anki',
  loading: 'Adding…',
  added: 'Added to Anki',
  duplicate: 'Already in Anki',
  error: 'Try again',
  queued: 'Queued',
};

export function AddToAnkiButton({ state, onClick }) {
  const disabled = state === 'loading' || state === 'added' || state === 'duplicate' || state === 'queued';

  return (
    <button
      type="button"
      className={`button add-button is-${state}`}
      onClick={onClick}
      disabled={disabled}
    >
      {state === 'loading' ? (
        <Spinner />
      ) : state === 'added' ? (
        <CheckIcon className="icon" />
      ) : (
        <PlusIcon className="icon" />
      )}
      {LABELS[state]}
    </button>
  );
}
