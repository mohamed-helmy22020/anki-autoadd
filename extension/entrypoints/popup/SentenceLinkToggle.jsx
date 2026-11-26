import { useSentenceLinkToggle } from './useSentenceLinkToggle.js';

export function SentenceLinkToggle() {
  const { enabled, toggle } = useSentenceLinkToggle();
  return (
    <label className="provider-toggle sentence-link-toggle">
      <input type="checkbox" checked={enabled} onChange={(event) => toggle(event.target.checked)} />
      <span className="provider-dot" aria-hidden="true" />
      <span className="provider-name">Open sentence links in the panel</span>
    </label>
  );
}
