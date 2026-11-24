export function registerContentMessages({ open }) {
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message?.type === 'open-panel' && message.text) {
      open(message.text);
      sendResponse({ ok: true });
      return true;
    }
    return false;
  });
}
