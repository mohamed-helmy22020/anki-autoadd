export function splitSelectionWords(text) {
  return String(text ?? '')
    .replace(/[^\p{L}\p{N}'\s]/gu, ' ')
    .split(/\s+/)
    .map((word) => word.replace(/^'+|'+$/g, ''))
    .filter(Boolean);
}

export function isMultiWordSelection(text) {
  return splitSelectionWords(text).length > 1;
}
