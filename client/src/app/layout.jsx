import { AppShell } from '../components/AppShell.jsx';
import { getCachedLanguages } from '../lib/cachedLanguages.js';
import { getCachedConfig } from '../lib/cachedConfig.js';
import { Suspense } from 'react';
import HealthData from '../components/HealthData.jsx';
import '../styles/index.css';

export const metadata = {
  title: 'Anki Autoadd',
  description: 'Look up a word with LibreTranslate and add the translation you like to Anki.',
};

export default async function RootLayout({ children }) {
  const languages = await getCachedLanguages();
  const config = await getCachedConfig();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#f6f4ef" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => { try { const stored = localStorage.getItem('anki-autoadd.theme.v1'); const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; document.documentElement.dataset.theme = stored === 'light' || stored === 'dark' ? stored : system; } catch { document.documentElement.dataset.theme = 'light'; } })();`,
          }}
        />
      </head>
      <body>
        <Suspense fallback={null}>
          <HealthData />
        </Suspense>
        <AppShell initialLanguages={languages} initialConfig={config}>{children}</AppShell>
      </body>
    </html>
  );
}
