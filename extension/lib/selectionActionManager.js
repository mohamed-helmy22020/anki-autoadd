import { createSelectionAction } from './selectionAction.js';

export function createSelectionActionManager(onOpen) {
  let action = null;

  function hide() {
    if (action) {
      action.remove();
      action = null;
    }
  }

  function show(text, rect) {
    hide();
    const button = createSelectionAction(rect, () => onOpen(text, rect));
    document.body.appendChild(button);
    action = button;
  }

  return { show, hide };
}
