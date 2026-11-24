import { clearRecent, clearCache, clearCustomTranslations } from '../../lib/settingsStore.js';

export function StorageSettings() {
  async function clear(kind, action) {
    if (!window.confirm(`Clear ${kind}?`)) return;
    await action();
  }

  return (
    <>
      <button onClick={() => clear('recent words', clearRecent)}>Clear recent words</button>
      <button onClick={() => clear('translation cache', clearCache)}>Clear translation cache</button>
      <button onClick={() => clear('custom translations', clearCustomTranslations)}>Clear custom translations</button>
    </>
  );
}
