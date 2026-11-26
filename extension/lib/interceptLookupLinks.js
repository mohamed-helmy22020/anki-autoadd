import { clientSentenceFromLink } from './clientSentenceFromLink.js';

export function interceptLookupLinks({ onOpen }) {
  function handleClick(event) {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const anchor = event.target?.closest?.('a[href]');
    if (!anchor || anchor.hasAttribute('download')) return;

    const sentence = clientSentenceFromLink(anchor.getAttribute('href') || '', location.href);
    if (!sentence) return;

    const word = anchor.classList?.contains('vpe-word')
      ? String(anchor.textContent || '').trim()
      : '';
    onOpen(word || sentence, anchor.getBoundingClientRect());

    event.preventDefault();
    event.stopImmediatePropagation();
  }

  document.addEventListener('click', handleClick, true);
  return () => document.removeEventListener('click', handleClick, true);
}
