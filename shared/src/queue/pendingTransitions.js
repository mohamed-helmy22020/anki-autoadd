export function isPendingDuplicate(list, item) {
  return (list ?? []).some(
    (entry) => entry.word === item.word && entry.translation === item.translation,
  );
}

export function enqueuePendingTransition(list, item) {
  if (isPendingDuplicate(list, item)) return list ?? [];
  return [...(list ?? []), item];
}

export function removePendingById(list, id) {
  return (list ?? []).filter((item) => item.id !== id);
}

export function updatePendingItem(list, id, patch) {
  const current = (list ?? []).find((item) => item.id === id);
  if (!current) return { list: list ?? [], ok: false };

  const nextWord = patch.word ?? current.word;
  const nextTranslation = patch.translation ?? current.translation;
  const duplicate = (list ?? []).some(
    (entry) => entry.id !== id && entry.word === nextWord && entry.translation === nextTranslation,
  );
  if (duplicate) return { list: list ?? [], ok: false };

  const next = (list ?? []).map((item) =>
    item.id === id ? { ...item, ...patch } : item,
  );
  return { list: next, ok: true };
}

