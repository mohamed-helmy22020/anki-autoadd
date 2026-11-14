'use client';

import { useEffect, useState } from 'react';
import { api } from '../api/index.js';
import { addRecentWord } from '../storage/recent.js';
import { storeRecentTarget } from '../settings/recentTarget.js';

const KEYS = ['libre', 'google', 'bing', 'ai'];

function freshProviders() {
  return Object.fromEntries(KEYS.map((key) => [key, { status: 'loading', result: null, error: null }]));
}

function updateProvider(state, key, patch) {
  return { ...state, providers: { ...state.providers, [key]: { ...state.providers[key], ...patch } } };
}

export function useTranslation({
  word,
  sourceLang,
  targetLang,
  alternatives,
  mainProvider,
  providers,
  aiSettings,
  recordRecent = true,
  attempt,
}) {
  const [state, setState] = useState(() => ({ error: null, providers: freshProviders() }));

  useEffect(() => {
    if (!word) {
      setState({ error: 'No word was provided.', providers: freshProviders() });
      return undefined;
    }

    const enabled = (key) => providers?.[key] ?? true;
    const controller = new AbortController();
    setState({ error: null, providers: freshProviders() });

    const run = (key, request) => {
      if (!enabled(key)) return Promise.resolve(null);
      return request().then(
        (value) => {
          if (controller.signal.aborted) return value;
          setState((current) => updateProvider(current, key, { status: 'done', result: value, error: null }));
          if (recordRecent) {
            addRecentWord(word, sourceLang, targetLang);
            storeRecentTarget(targetLang);
          }
          return value;
        },
        (reason) => {
          if (controller.signal.aborted) return null;
          setState((current) =>
            updateProvider(current, key, {
              status: 'error',
              result: null,
              error: reason?.message ?? 'Translation failed.',
            }),
          );
          return null;
        },
      );
    };

    run('libre', () =>
      api.translate({ word, source: sourceLang, target: targetLang, alternatives, signal: controller.signal }),
    );
    run('google', () =>
      api.googleTranslate({ word, source: sourceLang, target: targetLang, signal: controller.signal }),
    );
    run('bing', () =>
      api.bingTranslate({ word, source: sourceLang, target: targetLang, signal: controller.signal }),
    );
    run('ai', () =>
      api.aiTranslate({
        word,
        source: sourceLang,
        target: targetLang,
        signal: controller.signal,
        provider: aiSettings?.aiProvider,
        model: aiSettings?.aiModel,
        baseUrl: aiSettings?.aiBaseUrl,
        apiKey: aiSettings?.aiApiKey,
      }),
    );

    return () => controller.abort();
  }, [
    word,
    sourceLang,
    targetLang,
    alternatives,
    mainProvider,
    providers,
    aiSettings?.aiProvider,
    aiSettings?.aiModel,
    aiSettings?.aiBaseUrl,
    aiSettings?.aiApiKey,
    recordRecent,
    attempt,
  ]);

  return state;
}
