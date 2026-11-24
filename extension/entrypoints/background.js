import { defineBackground } from 'wxt/utils/define-background';
import { lookup, health, config } from '../lib/index.js';
import { fetchJson } from '../lib/appServer.js';
import { getExtensionTheme } from '../lib/theme.js';

const MENU_ID = 'anki-autoadd-selection';

export default defineBackground(() => {
  function createMenu() {
    chrome.contextMenus.removeAll(() => {
      void chrome.runtime.lastError;
      chrome.contextMenus.create(
        { id: MENU_ID, title: 'Anki Autoadd: translate selection', contexts: ['selection'] },
        () => { void chrome.runtime.lastError; },
      );
    });
  }

  chrome.runtime.onInstalled.addListener(createMenu);

  chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId !== 'anki-autoadd-selection' || !tab?.id) return;
    chrome.tabs.sendMessage(tab.id, {
      type: 'open-panel',
      text: info.selectionText || '',
    });
  });

  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    (async () => {
      try {
        if (message?.type === 'health') {
          sendResponse({ ok: true, data: await health() });
        } else if (message?.type === 'lookup') {
          sendResponse({ ok: true, data: await lookup(message.payload) });
        } else if (message?.type === 'config') {
          sendResponse({ ok: true, data: await config() });
        } else if (message?.type === 'anki-decks') {
          sendResponse({ ok: true, data: await fetchJson('/api/anki/decks') });
        } else if (message?.type === 'anki-note-types') {
          sendResponse({ ok: true, data: await fetchJson('/api/anki/note-types') });
        } else if (message?.type === 'anki-fields') {
          sendResponse({ ok: true, data: await fetchJson(`/api/anki/note-types/${encodeURIComponent(message.name)}/fields`) });
        } else if (message?.type === 'add-note') {
          try {
            const data = await fetchJson('/api/anki/notes', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(message.payload),
            });
            sendResponse({ ok: true, data });
          } catch (error) {
            sendResponse({ ok: false, error: error?.message || 'Failed to add note.', status: error?.status ?? 0 });
          }
        } else if (message?.type === 'encrypt-ai-key') {
          try {
            const data = await fetchJson('/api/ai-key/encrypt', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ apiKey: message.apiKey }),
            });
            sendResponse({ ok: true, data });
          } catch (error) {
            sendResponse({ ok: false, error: error?.message || 'Failed to encrypt key.', status: error?.status ?? 0 });
          }
        } else if (message?.type === 'ai-models') {
          try {
            const data = await fetchJson('/api/ai-models', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(message.payload),
            });
            sendResponse({ ok: true, data });
          } catch (error) {
            sendResponse({ ok: false, error: error?.message || 'Failed to load models.', status: error?.status ?? 0 });
          }
        } else if (message?.type === 'theme') {
          sendResponse({ ok: true, data: { theme: await getExtensionTheme() } });
        } else if (message?.type === 'open-options') {
          chrome.runtime.openOptionsPage();
          sendResponse({ ok: true });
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
