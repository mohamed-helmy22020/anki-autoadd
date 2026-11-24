import { createRoot } from 'react-dom/client';
import { LookupView } from '../components/LookupView.jsx';

export function createFloatingPanel(text) {
  const host = document.createElement('div');
  host.style.position = 'fixed';
  host.style.zIndex = '2147483647';

  const shadow = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = ':host{all:initial;} .panel{background:#fff;color:#111;border:1px solid #ccc;border-radius:8px;padding:8px;width:320px;max-height:80vh;overflow:auto;box-shadow:0 4px 12px rgba(0,0,0,.15);}';
  shadow.appendChild(style);
  const container = document.createElement('div');
  container.className = 'panel';
  shadow.appendChild(container);

  const root = createRoot(container);
  root.render(<LookupView initialText={text} />);

  return {
    host,
    unmount() {
      root.unmount();
    },
  };
}
