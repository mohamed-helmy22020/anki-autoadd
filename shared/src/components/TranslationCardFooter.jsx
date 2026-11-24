'use client';

import { AddToAnkiButton } from './AddToAnkiButton.jsx';
import { CardStatus } from './CardStatus.jsx';
import { CloseIcon, EditIcon, PlusIcon } from './icons/index.js';

export function TranslationCardFooter({ text, state, status, onAdd, onEdit, onSave, onDelete }) {
  return (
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
  );
}
