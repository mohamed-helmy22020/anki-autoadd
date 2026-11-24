import { createRoot } from 'react-dom/client';
import { systemTheme } from 'shared/theme';
import { getExtensionTheme } from './theme.js';
import styles from '../styles/index.css?inline';
import { LookupView } from '../components/index.js';

export function createFloatingPanel(text) {
  const host = document.createElement('div');
  host.style.position = 'fixed';
  host.style.zIndex = '2147483647';

  const shadow = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = ':host{all:initial;}' + styles.replaceAll(':root', ':host');
  shadow.appendChild(style);
  const container = document.createElement('div');
  container.className = 'panel';
  container.dataset.theme = systemTheme();
  getExtensionTheme().then((theme) => { container.dataset.theme = theme; }).catch(() => {});
  shadow.appendChild(container);

  const root = createRoot(container);
  root.render(<LookupView initialText={text} compact />);

  return {
    host,
    unmount() {
      root.unmount();
    },
  };
}
