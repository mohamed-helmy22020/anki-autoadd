export function lookupHref(word, { source, target, alternatives }) {
  const params = new URLSearchParams({
    source,
    target,
    alternatives: String(alternatives ?? 3),
  });
  return `/sentence/${encodeURIComponent(word)}?${params}`;
}
