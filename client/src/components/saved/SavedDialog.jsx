'use client';

import { useDialogLifecycle } from '../../hooks/useDialogLifecycle.js';
import { CloseIcon } from '../ui/icons/index.js';
import { SavedItem } from './SavedItem.jsx';

export function SavedDialog({ open, onClose, saved, onRemove, onUpdate, onAddOne, onAddAndDelete, onAddAll, onClearAll }) {
  useDialogLifecycle(open, onClose);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="saved-title">
        <div className="modal-header">
          <div>
            <p className="eyebrow">Saved for later</p>
            <h2 id="saved-title">Saved notes</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close">
            <CloseIcon className="icon" />
          </button>
        </div>

        {saved.length === 0 ? (
          <p className="pending-empty">No saved notes.</p>
        ) : (
          <>
            <ul className="pending-list">
              {saved.map((item) => (
                <SavedItem
                  key={item.id}
                  item={item}
                  onSave={onUpdate}
                  onDelete={onRemove}
                  onAdd={onAddOne}
                  onAddAndDelete={onAddAndDelete}
                />
              ))}
            </ul>
            <footer className="modal-footer">
              <button
                type="button"
                className="button button-ghost"
                onClick={() => {
                  if (window.confirm('Delete all saved notes?')) onClearAll();
                }}
              >
                Clear all
              </button>
              <button type="button" className="button button-primary" onClick={onAddAll}>
                Add all to Anki
              </button>
              <button type="button" className="button button-ghost" onClick={onClose}>
                Close
              </button>
            </footer>
          </>
        )}
      </div>
    </div>
  );
}
