import { useEffect, useRef, useState } from 'react';
import { FALLBACK_SETTINGS, normalizeDraft } from 'shared/settings';
import { loadRecent, recordRecent, storeLastPair, loadCustomTranslations, addCustomTranslation } from '../../lib/persist.js';
import { useBootstrap } from './useBootstrap.js';

export function useLookup(initialText = '') {
  const [text, setText] = useState(initialText);
  const [source, setSource] = useState(FALLBACK_SETTINGS.sourceLang);
  const [target, setTarget] = useState(FALLBACK_SETTINGS.targetLang);
  const [alternatives, setAlternatives] = useState(FALLBACK_SETTINGS.alternativesCount);
  const [settings, setSettings] = useState(FALLBACK_SETTINGS);
  const [health, setHealth] = useState({ libretranslate: null, anki: null });
  const [state, setState] = useState({ providers: {}, error: null });
  const [recent, setRecent] = useState([]);
  const [extras, setExtras] = useState([]);
  const [manual, setManual] = useState('');
  const [translating, setTranslating] = useState(false);
  const requestRef = useRef(0);
  const pairTouchedRef = useRef(false);
  const textRef = useRef(initialText);

  useBootstrap({ setSettings, setSource, setTarget, setAlternatives, setHealth, pairTouchedRef });

  useEffect(() => {
    if (textRef.current) {
      runLookup(textRef.current, { source, target });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source, target]);

  useEffect(() => {
    if (!source || !target) return;
    (async () => {
      setRecent(await loadRecent(source, target));
    })();
  }, [source, target]);

  function updateText(value) {
    requestRef.current += 1;
    textRef.current = value;
    setText(value);
    setTranslating(false);
  }

  function changePair(pair) {
    pairTouchedRef.current = true;
    setSource(pair.source);
    setTarget(pair.target);
    void storeLastPair({ source: pair.source, target: pair.target });
  }

  async function runLookup(nextText = text, nextPair = { source, target }) {
    const word = String(nextText ?? '').trim();
    if (!word) return;
    const requestId = ++requestRef.current;
    setTranslating(true);
    setState({ providers: {}, error: null });

    try {
      const draft = normalizeDraft({ ...settings, sourceLang: nextPair.source, targetLang: nextPair.target, alternativesCount: alternatives });
      setSettings(draft);

      const response = await chrome.runtime.sendMessage({
        type: 'lookup',
        payload: {
          q: word, source: nextPair.source, target: nextPair.target, alternatives,
          providers: draft.providers,
          aiProvider: draft.aiProvider,
          aiModel: draft.aiModel,
          aiBaseUrl: draft.aiBaseUrl,
          aiApiKey: draft.aiApiKey,
        },
      });

      if (requestId !== requestRef.current) return;
      if (!response?.ok) {
        setState({ providers: {}, error: response?.error || 'Lookup failed.' });
        return;
      }

      setState(response.data);
      await recordRecent(word, nextPair.source, nextPair.target);
      setRecent(await loadRecent(nextPair.source, nextPair.target));
      setExtras(await loadCustomTranslations(word, nextPair.source, nextPair.target));
    } finally {
      if (requestId === requestRef.current) setTranslating(false);
    }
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
    text, setText: updateText, source, setPair: changePair, target, alternatives, setAlternatives,
    settings, health, state, recent, extras, manual, setManual, translating, runLookup, saveManual,
  };
}
