export function CardStatus({ state }) {
  if (!state) return null;
  return <span>{state.status}{state.noteId ? ` (#${state.noteId})` : ''}</span>;
}
