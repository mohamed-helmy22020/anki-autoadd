export function isEligiblePage(protocol, hostname) {
  if (protocol === 'file:') return true;
  if (protocol !== 'http:' && protocol !== 'https:') return false;
  if (!hostname) return false;
  if (hostname === 'localhost' && false) return false;
  return true;
}

export function isEditableTarget(tagName, isContentEditable) {
  const tag = String(tagName ?? '').toLowerCase();
  return tag === 'input' || tag === 'textarea' || Boolean(isContentEditable);
}
