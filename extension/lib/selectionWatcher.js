import { isEditableTarget } from './pageEligible.js';

export function startSelectionWatcher({ onSelection }) {
  function notify() {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) {
      onSelection(null);
      return;
    }
    const text = selection.toString().trim();
    if (!text) {
      onSelection(null);
      return;
    }
    const range = selection.getRangeAt(0);
    const node = range.commonAncestorContainer;
    const element = node.nodeType === Node.TEXT_NODE ? node.parentElement : node;
    if (isEditableTarget(element?.tagName, element?.isContentEditable)) {
      onSelection(null);
      return;
    }
    onSelection({ text, rect: range.getBoundingClientRect() });
  }

  function handleSelectionChange() {
    window.setTimeout(notify, 0);
  }

  function handleScroll() {
    onSelection(null);
  }

  document.addEventListener('selectionchange', handleSelectionChange);
  document.addEventListener('scroll', handleScroll, true);

  return function stop() {
    document.removeEventListener('selectionchange', handleSelectionChange);
    document.removeEventListener('scroll', handleScroll, true);
  };
}
