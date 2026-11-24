export function isSavedDuplicate(list, item) {
  return (list ?? []).some(
    (entry) => entry.word === item.word && entry.translation === item.translation,
  );
}

export function addSavedItem(list, item) {
  if (isSavedDuplicate(list, item)) return list ?? [];
  const entry = { id: crypto.randomUUID(), createdAt: Date.now(), ...item };
  return [entry, ...(list ?? [])];
}

export function removeSavedById(list, id) {
  return (list ?? []).filter((item) => item.id !== id);
}

export function updateSavedItem(list, id, patch) {
  const current = (list ?? []).find((item) => item.id === id);
  if (!current) return list ?? [];

  const nextWord = patch.word ?? current.word;
  const nextTranslation = patch.translation ?? current.translation;
  const duplicate = (list ?? []).some(
    (entry) => entry.id !== id && entry.word === nextWord && entry.translation === nextTranslation,
  );
  if (duplicate) return list ?? [];

  return (list ?? []).map((item) =>
    item.id === id ? { ...item, ...patch } : item,
  );
}

export function clearSavedList() {
  return [];
}

