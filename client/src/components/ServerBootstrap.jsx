import { AppShell } from './AppShell.jsx';
import { getCachedLanguages } from '../lib/cachedLanguages.js';
import { fetchConfig, fetchHealth } from '../lib/fetchConfig.js';

export async function ServerBootstrap({ children }) {
  const languages = await getCachedLanguages();

  return (
    <AppShell initialLanguages={languages}>
      {children}
    </AppShell>
  );
}
