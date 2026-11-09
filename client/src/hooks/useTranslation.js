import { useEffect, useState } from 'react';
import { api } from '../api/index.js';
import { addRecentWord } from '../storage/recent.js';

const INITIAL_STATE = { loading: true, data: null, error: null };

export function useTranslation({ word, sourceLang, targetLang, attempt }) {
  const [state, setState] = useState(INITIAL_STATE);

  useEffect(() => {
    if (!word) {
      setState({ loading: false, data: null, error: 'No word was provided.' });
      return undefined;
    }

    const controller = new AbortController();
    setState({ loading: true, data: null, error: null });

    api
      .translate({
        word,
        source: sourceLang,
        target: targetLang,
        alternatives: 3,
        signal: controller.signal,
      })
      .then((data) => {
        setState({ loading: false, data, error: null });
        addRecentWord(word);
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setState({ loading: false, data: null, error: error.message });
      });

    return () => controller.abort();
  }, [word, sourceLang, targetLang, attempt]);

  return state;
}
