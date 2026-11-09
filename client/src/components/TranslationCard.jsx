import { CheckIcon, PlusIcon, Spinner } from './Icons.jsx';

const LABELS = {
  idle: 'Add to Anki',
  loading: 'Adding…',
  added: 'Added to Anki',
  duplicate: 'Already in Anki',
  error: 'Try again',
};

export default function TranslationCard({ text, badge, primary = false, status, onAdd }) {
  const state = status?.status ?? 'idle';
  const disabled = state === 'loading' || state === 'added' || state === 'duplicate';

  return (
    <article className={`translation-card${primary ? ' is-primary' : ''}`}>
      <div className="card-top">
        <span className={`badge${primary ? ' badge-primary' : ''}`}>{badge}</span>
        {primary && <span className="badge badge-muted">LibreTranslate</span>}
      </div>

      <p className="translation-text" dir="auto">
        {text}
      </p>

      <div className="card-footer">
        <button
          type="button"
          className={`button add-button is-${state}`}
          onClick={() => onAdd(text)}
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

        <div className="card-status" aria-live="polite">
          {status?.message && <p className="card-error">{status.message}</p>}
          {state === 'added' && status?.noteId && (
            <p className="card-note">Note {status.noteId} created.</p>
          )}
        </div>
      </div>
    </article>
  );
}
