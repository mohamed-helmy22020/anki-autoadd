export function PendingDialog({ open, pending, onClose, onRetry, onRemove, onUpdate }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" role="dialog" aria-modal="true">
        <h2>Pending</h2>
        {pending.map((item) => (
          <div key={item.id}>
            <span>{item.word} → {item.translation}</span>
            <button onClick={() => onRetry(item.id)}>Retry</button>
            <button onClick={() => onRemove(item.id)}>Delete</button>
            <button onClick={() => { const word = window.prompt('Word', item.word); if (word === null) return; const translation = window.prompt('Translation', item.translation); if (translation === null) return; onUpdate?.(item.id, { word, translation }); }}>Edit</button>
          </div>
        ))}
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
