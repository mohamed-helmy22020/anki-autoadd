'use client';

export function SettingsFooter({ onReset, onCancel }) {
  return (
    <footer className="modal-footer">
      <button type="button" className="button button-ghost reset-button" onClick={onReset}>
        Reset to defaults
      </button>
      <div className="modal-footer-actions">
        <button type="button" className="button button-ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="button button-primary">
          Save settings
        </button>
      </div>
    </footer>
  );
}
