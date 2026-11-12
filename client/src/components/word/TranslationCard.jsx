'use client';

import { AddToAnkiButton } from './AddToAnkiButton.jsx';
import { CardStatus } from './CardStatus.jsx';
import { EditIcon, PlusIcon } from '../ui/icons/index.js';
import { SpeakButton } from '../ui/SpeakButton.jsx';

export function TranslationCard({
  text,
  badge,
  primary = false,
  status,
  lang,
  voiceName,
  rate,
  pitch,
  volume,
  onAdd,
  onEdit,
  onSave,
}) {
  const state = status?.status ?? 'idle';
  const badgeClass = badge?.includes('Google')
    ? 'badge badge-google'
    : badge?.includes('Bing')
      ? 'badge badge-bing'
      : badge?.includes('Libre')
        ? 'badge badge-libre'
        : 'badge';

  return (
    <article className={`translation-card${primary ? ' is-primary' : ''}`}>
      <div className="card-top">
        <span className={`${badgeClass}${primary ? ' badge-primary' : ''}`}>{badge}</span>
        <SpeakButton
          text={text}
          lang={lang}
          voiceName={voiceName}
          rate={rate}
          pitch={pitch}
          volume={volume}
          label={`Listen to ${text}`}
        />
      </div>

      <p className="translation-text" dir="auto">
        {text}
      </p>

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
        </div>
        <CardStatus state={state} message={status?.message} noteId={status?.noteId} />
      </div>
    </article>
  );
}
