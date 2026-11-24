'use client';

import { SpeakButton } from './SpeakButton.jsx';
import { TranslationCardFooter } from './TranslationCardFooter.jsx';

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
        <TranslationCardFooter
          text={text}
          state={state}
          status={status}
          onAdd={onAdd}
          onEdit={onEdit}
          onSave={onSave}
          onDelete={onDelete}
        />
      )}
    </article>
  );
}
