import { AppShell } from '../components/AppShell.jsx';
import { getCachedConfig } from '../lib/cachedConfig.js';
import { Suspense } from 'react';
import HealthData from '../components/HealthData.jsx';
import { ThemeScript } from '../components/layout/ThemeScript.jsx';
import '../styles/index.css';

export const metadata = {
  title: 'Anki Autoadd',
  description: 'Look up a word with LibreTranslate and add the translation you like to Anki.',
};

export default async function RootLayout({ children }) {
  const config = await getCachedConfig();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#f6f4ef" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <ThemeScript />
      </head>
      <body>
        <Suspense fallback={null}>
          <HealthData />
        </Suspense>
        <AppShell initialConfig={config}>{children}</AppShell>
      </body>
    </html>
  );
}
