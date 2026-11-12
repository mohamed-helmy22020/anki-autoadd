'use client';

import { useEffect, useState } from 'react';
import { api } from '../api/index.js';
import { addRecentWord } from '../storage/recent.js';

const INITIAL_STATE = { loading: true, libre: null, google: null, bing: null, error: null };

function stateFromInitial(initial) {
  if (!initial) return INITIAL_STATE;
  return {
    loading: false,
    libre: initial.libre ?? null,
    google: initial.google ?? null,
    bing: initial.bing ?? null,
    error: initial.error ?? null,
  };
}

export function useTranslation({ word, sourceLang, targetLang, alternatives, mainProvider, attempt, initial }) {
  const [state, setState] = useState(() => stateFromInitial(initial));

  useEffect(() => {
    if (initial && attempt === 0) {
      setState(stateFromInitial(initial));
      return undefined;
    }

    if (!word) {
      setState({ loading: false, libre: null, google: null, bing: null, error: 'No word was provided.' });
      return undefined;
    }

    const controller = new AbortController();
    setState({ loading: true, libre: null, google: null, bing: null, error: null });

    const onProvider = (name, promise) => {
      return promise.then(
        (value) => {
          if (controller.signal.aborted) return value;
          setState((current) => ({ ...current, [name]: value }));
          return value;
        },
        (reason) => {
          if (controller.signal.aborted) throw reason;
          setState((current) => ({ ...current, [name]: null }));
          throw reason;
        },
      );
    };

    Promise.allSettled([
      onProvider(
        'libre',
        api.translate({
          word,
          source: sourceLang,
          target: targetLang,
          alternatives,
          signal: controller.signal,
        }),
      ),
      onProvider(
        'google',
        api.googleTranslate({
          word,
          source: sourceLang,
          target: targetLang,
          signal: controller.signal,
        }),
      ),
      onProvider(
        'bing',
        api.bingTranslate({
          word,
          source: sourceLang,
          target: targetLang,
          signal: controller.signal,
        }),
      ),
    ]).then(([libreResult, googleResult, bingResult]) => {
      if (controller.signal.aborted) return;

      const libre = libreResult.status === 'fulfilled' ? libreResult.value : null;
      const google = googleResult.status === 'fulfilled' ? googleResult.value : null;
      const bing = bingResult.status === 'fulfilled' ? bingResult.value : null;

      let error = null;
      if (!libre && !google && !bing) {
        error =
          libreResult.reason?.message ||
          googleResult.reason?.message ||
          bingResult.reason?.message ||
          'Translation failed.';
      }

      setState((current) => ({
        ...current,
        loading: false,
        libre,
        google,
        bing,
        error,
      }));

      if (libre || google || bing) addRecentWord(word);
    });

    return () => controller.abort();
  }, [word, sourceLang, targetLang, alternatives, mainProvider, attempt, initial]);

  useEffect(() => {
    if (initial) {
      setState(stateFromInitial(initial));
    }
  }, [initial]);

  return state;
}
