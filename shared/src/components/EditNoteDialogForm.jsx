'use client';

export function EditNoteDialogForm({ front, back, error, submitting, onFrontChange, onBackChange, onSubmit, onClose }) {
  return (
    <form className="settings-form" onSubmit={onSubmit}>
      <label className="field">
        <span>Front</span>
        <input
          value={front}
          onChange={(event) => onFrontChange(event.target.value)}
          dir="auto"
          autoFocus
        />
      </label>

      <label className="field">
        <span>Back</span>
        <input
          value={back}
          onChange={(event) => onBackChange(event.target.value)}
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
  );
}
