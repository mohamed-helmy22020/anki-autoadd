export function splitSelectionWords(text) {
  return String(text ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

export function isMultiWordSelection(text) {
  return splitSelectionWords(text).length > 1;
}
