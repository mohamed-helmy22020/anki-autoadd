import { useEffect, useState } from 'react';
import { FALLBACK_SETTINGS, normalizeDraft } from 'shared/settings';
import { loadRecent, recordRecent, storeLastPair, loadCustomTranslations, addCustomTranslation } from '../../lib/persist.js';
import { useBootstrap } from './useBootstrap.js';

export function useLookup(initialText = '') {
  const [text, setText] = useState(initialText);
  const [source, setSource] = useState(FALLBACK_SETTINGS.sourceLang);
  const [target, setTarget] = useState(FALLBACK_SETTINGS.targetLang);
  const [alternatives, setAlternatives] = useState(FALLBACK_SETTINGS.alternativesCount);
  const [settings, setSettings] = useState(FALLBACK_SETTINGS);
  const [health, setHealth] = useState(null);
  const [state, setState] = useState({ providers: {}, error: null });
  const [recent, setRecent] = useState([]);
  const [extras, setExtras] = useState([]);
  const [manual, setManual] = useState('');

  useBootstrap({ setSettings, setSource, setTarget, setAlternatives, setHealth });

  useEffect(() => {
    if (initialText) {
      runLookup(initialText);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!source || !target) return;
    (async () => {
      setRecent(await loadRecent(source, target));
    })();
  }, [source, target]);

  async function runLookup(nextText = text) {
    const word = String(nextText ?? '').trim();
    if (!word) return;

    const draft = normalizeDraft({ ...settings, sourceLang: source, targetLang: target, alternativesCount: alternatives });
    setSettings(draft);
    setState({ providers: {}, error: null });

    const response = await chrome.runtime.sendMessage({
      type: 'lookup',
      payload: {
        q: word,
        source,
        target,
        alternatives,
        providers: draft.providers,
        aiProvider: draft.aiProvider,
        aiModel: draft.aiModel,
        aiBaseUrl: draft.aiBaseUrl,
        aiApiKey: draft.aiApiKey,
      },
    });

    if (!response?.ok) {
      setState({ providers: {}, error: response?.error || 'Lookup failed.' });
      return;
    }

    setState(response.data);
    await storeLastPair({ source, target });
    await recordRecent(word, source, target);
    setRecent(await loadRecent(source, target));
    setExtras(await loadCustomTranslations(word, source, target));
  }

  async function saveManual(value = manual) {
    const word = String(text ?? '').trim();
    const trimmed = String(value ?? '').trim();
    if (!word || !trimmed) return;
    await addCustomTranslation(word, source, target, trimmed);
    setExtras(await loadCustomTranslations(word, source, target));
    setManual('');
  }

  return {
    text, setText, source, setSource, target, setTarget, alternatives, setAlternatives,
    settings, health, state, recent, extras, manual, setManual, runLookup, saveManual,
  };
}
