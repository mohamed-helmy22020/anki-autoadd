'use client';

import { useEffect, useState } from 'react';
import { Header } from './layout/Header.jsx';
import { SettingsDialog } from './settings/SettingsDialog.jsx';
import { useBootstrap } from '../hooks/useBootstrap.js';
import { useHealth } from '../hooks/useHealth.js';
import { useTheme } from '../hooks/useTheme.js';
import { useToast } from '../hooks/useToast.js';
import { storeSettings } from '../settings/index.js';
import { BootScreen } from './BootScreen.jsx';
import { AppContext } from '../context/AppContext.jsx';
import { Suspense } from 'react';
import { HealthResolver } from './HealthResolver.jsx';

export function AppShell({ children, initialLanguages = [], initialConfig = null, healthPromise = null }) {
  const { settings, setSettings, defaults, languages } = useBootstrap(initialLanguages, initialConfig);
  const [resolvedHealth, setResolvedHealth] = useState(null);
  const health = useHealth(resolvedHealth);
  const { theme, toggle: toggleTheme } = useTheme();
  const { toast, notify } = useToast();
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  const handleSaveSettings = (next) => {
    setSettings(next);
    storeSettings(next);
    setSettingsOpen(false);
    notify('Settings saved');
  };

  if (!settings) return <BootScreen />;

  const value = { settings, setSettings, defaults, languages, health, notify };

  return (
    <AppContext.Provider value={value}>
      <div className="app">
        <Header
          health={health}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenSettings={() => setSettingsOpen(true)}
        />

        {healthPromise && (
        <Suspense fallback={null}>
          <HealthResolver promise={healthPromise} onResolve={setResolvedHealth} />
        </Suspense>
      )}

      <main className="shell">{children}</main>

        <SettingsDialog
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          settings={settings}
          defaults={defaults}
          onSave={handleSaveSettings}
          languages={languages}
        />

        {toast && (
          <div className={`toast toast-${toast.tone}`} role="status">
            {toast.message}
          </div>
        )}
      </div>
    </AppContext.Provider>
  );
}
