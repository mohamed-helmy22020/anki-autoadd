'use client';

import { useDialogLifecycle } from '../../hooks/useDialogLifecycle.js';
import { CloseIcon } from '../ui/icons/index.js';
import { PendingItem } from './PendingItem.jsx';

export function PendingDialog({ open, onClose, pending, onRemove, onUpdate, onRetry }) {
  useDialogLifecycle(open, onClose);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="pending-title">
        <div className="modal-header">
          <div>
            <p className="eyebrow">Queued for Anki</p>
            <h2 id="pending-title">Pending notes</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close">
            <CloseIcon className="icon" />
          </button>
        </div>

        {pending.length === 0 ? (
          <p className="pending-empty">No pending notes.</p>
        ) : (
          <ul className="pending-list">
            {pending.map((item) => (
              <PendingItem
                key={item.id}
                item={item}
                onSave={onUpdate}
                onDelete={onRemove}
                onRetry={onRetry}
              />
            ))}
          </ul>
        )}

        <footer className="modal-footer">
          <button type="button" className="button button-ghost" onClick={onClose}>
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
