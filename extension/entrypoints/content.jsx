import { defineContentScript } from 'wxt/utils/define-content-script';
import { isEligiblePage } from '../lib/pageEligible.js';
import { startSelectionWatcher } from '../lib/selectionWatcher.js';
import { createSelectionActionManager } from '../lib/selectionActionManager.js';
import { createPanelManager } from '../lib/panelManager.js';
import { registerContentMessages } from '../lib/contentMessages.js';
import { watchSentenceLinks } from '../lib/watchSentenceLinks.js';

export default defineContentScript({
  matches: ['<all_urls>'],
  main() {
    if (!isEligiblePage(location.protocol, location.hostname)) return;

    let lastRect = null;
    const panelManager = createPanelManager();
    const selectionActionManager = createSelectionActionManager(openPanel);

    function openPanel(text, rect) {
      selectionActionManager.hide();
      lastRect = rect || lastRect;
      panelManager.open(text, lastRect);
    }

    watchSentenceLinks(openPanel);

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

    registerContentMessages({ open: openPanel });
  },
});
