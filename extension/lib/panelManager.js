import { createFloatingPanel } from './floatingPanel.jsx';

export function createPanelManager() {
  let panel = null;

  function close() {
    if (panel) {
      panel.unmount();
      panel.host.remove();
      panel = null;
    }
    document.removeEventListener('mousedown', handleOutside, true);
    document.removeEventListener('keydown', handleEscape, true);
  }

  function handleOutside(event) {
    if (panel && !panel.host.contains(event.target)) {
      close();
    }
  }

  function handleEscape(event) {
    if (event.key === 'Escape') {
      close();
    }
  }

  function open(text, rect) {
    close();
    const sourceRect = rect || { top: 100, left: 100, right: 100, bottom: 100 };
    const nextPanel = createFloatingPanel(text);
    nextPanel.host.style.top = `${Math.min(window.innerHeight - 340, Math.max(8, sourceRect.top))}px`;
    nextPanel.host.style.left = `${Math.min(window.innerWidth - 360, Math.max(8, sourceRect.left))}px`;
    document.body.appendChild(nextPanel.host);
    panel = nextPanel;

    document.addEventListener('mousedown', handleOutside, true);
    document.addEventListener('keydown', handleEscape, true);
  }

  return { open, close };
}
