import { useEffect, useState } from 'react';

export function EditNoteDialog({ open, onClose, initialFront, initialBack, onSubmit }) {
  const [front, setFront] = useState(initialFront ?? '');
  const [back, setBack] = useState(initialBack ?? '');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;
    setFront(initialFront ?? '');
    setBack(initialBack ?? '');
    setError('');
    setSubmitting(false);
  }, [open, initialFront, initialBack]);

  if (!open) return null;

  async function submit(event) {
    event.preventDefault();
    const trimmedFront = front.trim();
    const trimmedBack = back.trim();
    if (!trimmedFront || !trimmedBack) {
      setError('Both fields are required.');
      return;
    }
    if (trimmedFront === trimmedBack) {
      setError('The front and back values must be different.');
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
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="modal" role="dialog" aria-modal="true">
        <form onSubmit={submit}>
          <label>Front <input value={front} onChange={(e) => setFront(e.target.value)} /></label>
          <label>Back <input value={back} onChange={(e) => setBack(e.target.value)} /></label>
          {error && <p>{error}</p>}
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit" disabled={submitting}>{submitting ? 'Adding…' : 'Add to Anki'}</button>
        </form>
      </div>
    </div>
  );
}
