'use client';

import { useEffect, useState } from 'react';
import { Header } from './layout/Header.jsx';
import { SettingsDialog } from './settings/SettingsDialog.jsx';
import { useBootstrap } from '../hooks/useBootstrap.js';
import { useTheme } from '../hooks/useTheme.js';
import { useToast } from '../hooks/useToast.js';
import { storeSettings } from '../settings/index.js';
import { BootScreen } from './BootScreen.jsx';
import { AppContext } from '../context/AppContext.jsx';
import { api } from '../api/index.js';

const INITIAL_HEALTH = { libretranslate: null, anki: null };

export function AppShell({ children, initialLanguages = [], initialConfig = null, healthPromise = null }) {
  const { settings, setSettings, defaults, languages } = useBootstrap(initialLanguages, initialConfig);
  const [health, setHealth] = useState(INITIAL_HEALTH);
  const { theme, toggle: toggleTheme } = useTheme();
  const { toast, notify } = useToast();
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    if (healthPromise) {
      healthPromise.then((result) => {
        if (result) setHealth(result);
      }).catch(() => {});
    }
  }, [healthPromise]);

  useEffect(() => {
    let cancelled = false;

    const check = async () => {
      try {
        const result = await api.health();
        if (!cancelled) setHealth(result);
      } catch {
        if (!cancelled) {
          setHealth({
            libretranslate: { ok: false, error: 'App server unreachable' },
            anki: { ok: false, error: 'App server unreachable' },
          });
        }
      }
    };

    let timer = null;
    const startPolling = () => {
      timer = setInterval(check, 30000);
    };

    if (healthPromise) {
      healthPromise
        .then((result) => {
          if (!cancelled && result) setHealth(result);
          startPolling();
        })
        .catch(() => {
          if (!cancelled) check();
          startPolling();
        });
    } else {
      check();
      startPolling();
    }

    return () => {
      cancelled = true;
      if (timer) clearInterval(timer);
    };
  }, [healthPromise]);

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
