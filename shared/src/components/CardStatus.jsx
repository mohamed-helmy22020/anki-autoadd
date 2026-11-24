'use client';

export function CardStatus({ state, message, noteId }) {
  return (
    <div className="card-status" aria-live="polite">
      {message && <p className="card-error">{message}</p>}
      {state === 'added' && noteId && <p className="card-note">Note {noteId} created.</p>}
    </div>
  );
}
