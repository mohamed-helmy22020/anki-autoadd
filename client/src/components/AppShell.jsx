'use client';

import { useEffect, useState } from 'react';
import { Header } from './layout/Header.jsx';
import { SettingsDialog } from './settings/SettingsDialog.jsx';
import { useBootstrap } from '../hooks/useBootstrap.js';
import { useTheme } from '../hooks/useTheme.js';
import { useToast } from '../hooks/useToast.js';
import { usePendingQueue } from '../hooks/usePendingQueue.js';
import { PendingDialog } from './pending/PendingDialog.jsx';
import { PendingContext } from '../context/PendingContext.jsx';
import { storeSettings } from '../settings/index.js';
import { BootScreen } from './BootScreen.jsx';
import { AppContext } from '../context/AppContext.jsx';
import { api } from '../api/index.js';

const INITIAL_HEALTH = { libretranslate: null, anki: null };

export function AppShell({ children, initialLanguages = [], initialConfig = null }) {
  const { settings, setSettings, defaults, languages } = useBootstrap(initialLanguages, initialConfig);
  const [health, setHealth] = useState(INITIAL_HEALTH);
  const { theme, toggle: toggleTheme } = useTheme();
  const { toast, notify } = useToast();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { pending, enqueue, remove, update, process, refresh } = usePendingQueue(health, notify);
  const [pendingOpen, setPendingOpen] = useState(false);

  useEffect(() => {
    const applyInitial = () => {
      if (window.__INITIAL_HEALTH__) setHealth(window.__INITIAL_HEALTH__);
    };
    applyInitial();
    window.addEventListener('initial-health', applyInitial);
    return () => window.removeEventListener('initial-health', applyInitial);
  }, []);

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

    check();
    const timer = setInterval(check, 30000);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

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
      <PendingContext.Provider value={{ pending, enqueue, remove, update, process, refresh }}>
        <div className="app">
        <Header
          health={health}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenSettings={() => setSettingsOpen(true)}
          onOpenPending={() => setPendingOpen(true)}
          pendingCount={pending.length}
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

        <PendingDialog
          open={pendingOpen}
          onClose={() => setPendingOpen(false)}
          pending={pending}
          onRemove={remove}
          onUpdate={update}
          onRetry={process}
        />

        {toast && (
          <div className={`toast toast-${toast.tone}`} role="status">
            {toast.message}
          </div>
        )}
        </div>
      </PendingContext.Provider>
    </AppContext.Provider>
  );
}
