'use client';

import { AddToAnkiButton } from './AddToAnkiButton.jsx';
import { CardStatus } from './CardStatus.jsx';
import { CloseIcon, EditIcon, PlusIcon } from '../ui/icons/index.js';
import { SpeakButton } from '../ui/SpeakButton.jsx';

export function TranslationCard({
  text,
  badge,
  badgeClass = 'badge',
  primary = false,
  error = null,
  status,
  lang,
  voiceName,
  rate,
  pitch,
  volume,
  onAdd,
  onEdit,
  onSave,
  onDelete,
}) {
  const state = status?.status ?? 'idle';

  return (
    <article className={`translation-card${primary ? ' is-primary' : ''}${error ? ' has-error' : ''}`}>
      <div className="card-top">
        <span className={`${badgeClass}${primary ? ' badge-primary' : ''}`}>{badge}</span>
        {!error && (
          <SpeakButton
            text={text}
            lang={lang}
            voiceName={voiceName}
            rate={rate}
            pitch={pitch}
            volume={volume}
            label={`Listen to ${text}`}
          />
        )}
      </div>

      {error ? (
        <p className="translation-error" role="status">
          {error}
        </p>
      ) : (
        <p className="translation-text" dir="auto">
          {text}
        </p>
      )}

      {!error && (
        <div className="card-footer">
          <div className="card-actions">
            <AddToAnkiButton state={state} onClick={() => onAdd(text)} />
            <button
              type="button"
              className="button button-ghost edit-add-button"
              onClick={() => onEdit?.(text)}
              disabled={state === 'loading' || state === 'added'}
            >
              <EditIcon className="icon" />
              <span>Edit &amp; Add</span>
            </button>
            <button
              type="button"
              className="button button-ghost edit-add-button"
              onClick={() => onSave?.(text)}
            >
              <PlusIcon className="icon" />
              <span>Save</span>
            </button>
            {onDelete && (
              <button
                type="button"
                className="button button-ghost edit-add-button"
                onClick={() => onDelete?.(text)}
                aria-label={`Delete ${text}`}
              >
                <CloseIcon className="icon" />
                <span>Delete</span>
              </button>
            )}
          </div>
          <CardStatus state={state} message={status?.message} noteId={status?.noteId} />
        </div>
      )}
    </article>
  );
}
