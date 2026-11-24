import { EditNoteDialog, PendingDialog, SavedDialog } from './index.js';

export function QueueDialogs({ editing, setEditing, pending, pendingOpen, setPendingOpen, saved, savedOpen, setSavedOpen, anki, handleSave }) {
  return (
    <>
      <EditNoteDialog
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        initialFront={editing?.front}
        initialBack={editing?.back}
        onSubmit={async (front, back) => {
          await anki.addCustom(front, back, editing.key);
        }}
      />

      <PendingDialog
        open={pendingOpen}
        pending={pending.pending}
        onClose={() => setPendingOpen(false)}
        onRetry={pending.retryOne}
        onRemove={pending.remove}
        onUpdate={pending.update}
      />

      <SavedDialog
        open={savedOpen}
        saved={saved.saved}
        onClose={() => setSavedOpen(false)}
        onAdd={saved.addOne}
        onAddAndDelete={saved.addOneAndDelete}
        onRemove={saved.remove}
        onClear={async () => {
          if (window.confirm('Clear all saved?')) await saved.clearAll();
        }}
        onUpdate={saved.update}
        onAddAll={saved.addAll}
      />
    </>
  );
}
