import { defineBackground } from 'wxt/utils/define-background';
import { lookup, health, config } from '../lib/index.js';

export default defineBackground(() => {
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    (async () => {
      try {
        if (message?.type === 'health') {
          sendResponse({ ok: true, data: await health() });
        } else if (message?.type === 'lookup') {
          sendResponse({ ok: true, data: await lookup(message.payload) });
        } else if (message?.type === 'config') {
          sendResponse({ ok: true, data: await config() });
        } else {
          sendResponse({ ok: false, error: 'Unknown message type.' });
        }
      } catch (error) {
        sendResponse({ ok: false, error: error?.message || 'Unexpected error.' });
      }
    })();
    return true;
  });
});
