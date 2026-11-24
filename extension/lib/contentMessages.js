export function registerContentMessages({ open }) {
  try {
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message?.type === 'open-panel' && message.text) {
        try {
          open(message.text);
          sendResponse({ ok: true });
        } catch (error) {
          if (!String(error?.message || '').includes('Extension context invalidated')) throw error;
        }
        return true;
      }
      return false;
    });
  } catch {
    // Stale content script after extension reload.
  }
}
