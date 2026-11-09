import { AddToAnkiButton } from './AddToAnkiButton.jsx';
import { CardStatus } from './CardStatus.jsx';

export function TranslationCard({ text, badge, primary = false, status, onAdd }) {
  const state = status?.status ?? 'idle';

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
        <AddToAnkiButton state={state} onClick={() => onAdd(text)} />
        <CardStatus state={state} message={status?.message} noteId={status?.noteId} />
      </div>
    </article>
  );
}
