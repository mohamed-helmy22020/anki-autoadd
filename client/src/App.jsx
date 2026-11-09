import { useEffect, useState } from 'react';
import { AppRoutes } from './components/AppRoutes.jsx';
import { BootScreen } from './components/BootScreen.jsx';
import { Header } from './components/layout/Header.jsx';
import { SettingsDialog } from './components/settings/SettingsDialog.jsx';
import { useBootstrap } from './hooks/useBootstrap.js';
import { useHealth } from './hooks/useHealth.js';
import { useTheme } from './hooks/useTheme.js';
import { useToast } from './hooks/useToast.js';
import { storeSettings } from './settings/index.js';

export default function App() {
  const { settings, setSettings, defaults, languages, decks, noteTypes } = useBootstrap();
  const health = useHealth();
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

  return (
    <div className="app">
      <Header
        health={health}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main className="shell">
        <AppRoutes
          health={health}
          settings={settings}
          languages={languages}
          notify={notify}
        />
      </main>

      <SettingsDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        defaults={defaults}
        onSave={handleSaveSettings}
        languages={languages}
        decks={decks}
        noteTypes={noteTypes}
      />

      {toast && (
        <div className={`toast toast-${toast.tone}`} role="status">
          {toast.message}
        </div>
      )}
    </div>
  );
}
