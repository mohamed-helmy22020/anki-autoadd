export function AddToAnkiButton({ state, onAdd, onEdit }) {
  return (
    <>
      <button onClick={onAdd} disabled={state?.status === 'adding'}>
        {state?.status === 'adding' ? 'Adding…' : 'Add to Anki'}
      </button>
      <button onClick={onEdit}>Edit & Add</button>
    </>
  );
}
