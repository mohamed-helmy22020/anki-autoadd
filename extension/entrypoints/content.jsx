import { defineContentScript } from 'wxt/utils/define-content-script';
import { isEligiblePage } from '../lib/pageEligible.js';
import { startSelectionWatcher } from '../lib/selectionWatcher.js';
import { createSelectionActionManager } from '../lib/selectionActionManager.js';
import { createPanelManager } from '../lib/panelManager.js';
import { registerContentMessages } from '../lib/contentMessages.js';

export default defineContentScript({
  matches: ['<all_urls>'],
  main() {
    if (!isEligiblePage(location.protocol, location.hostname)) return;

    let lastRect = null;
    const panelManager = createPanelManager();
    const selectionActionManager = createSelectionActionManager((text, rect) => {
      selectionActionManager.hide();
      lastRect = rect || lastRect;
      panelManager.open(text, rect || lastRect);
    });

    startSelectionWatcher({
      onSelection(selection) {
        if (!selection) {
          selectionActionManager.hide();
          return;
        }
        lastRect = selection.rect;
        selectionActionManager.show(selection.text, selection.rect);
      },
    });

    registerContentMessages({
      open: (text) => panelManager.open(text, lastRect),
    });
  },
});
