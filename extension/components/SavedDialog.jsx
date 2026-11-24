export function SavedDialog({ open, saved, onClose, onAdd, onAddAndDelete, onRemove, onClear, onUpdate, onAddAll }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" role="dialog" aria-modal="true">
        <h2>Saved</h2>
        {saved.map((item) => (
          <div key={item.id}>
            <span>{item.word} → {item.translation}</span>
            <button onClick={() => onAdd(item.id)}>Add</button>
            <button onClick={() => { if (window.confirm('Add and delete this saved item?')) onAddAndDelete(item.id); }}>Add & delete</button>
            <button onClick={() => { if (window.confirm('Delete this saved item?')) onRemove(item.id); }}>Delete</button>
            <button onClick={() => { const word = window.prompt('Word', item.word); if (word === null) return; const translation = window.prompt('Translation', item.translation); if (translation === null) return; onUpdate?.(item.id, { word, translation }); }}>Edit</button>
          </div>
        ))}
        <button onClick={() => { if (window.confirm('Add all saved notes?')) onAddAll?.(); }}>Add all</button>
        <button onClick={() => { if (window.confirm('Clear all saved?')) onClear?.(); }}>Clear all</button>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
