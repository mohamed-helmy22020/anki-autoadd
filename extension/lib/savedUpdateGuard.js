export function isSavedUpdateDuplicate(list, id, patch) {
  const current = (list ?? []).find((item) => item.id === id);
  if (!current) return false;
  const nextWord = patch?.word ?? current.word;
  const nextTranslation = patch?.translation ?? current.translation;
  return (list ?? []).some(
    (entry) => entry.id !== id && entry.word === nextWord && entry.translation === nextTranslation,
  );
}
