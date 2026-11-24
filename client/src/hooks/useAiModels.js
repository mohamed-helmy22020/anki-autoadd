'use client';

import { useEffect, useRef, useState } from 'react';
import { api } from '../api/index.js';
import { encryptKeyForRequest } from '../api/aiKey.js';

export function useAiModels(draft) {
  const [models, setModels] = useState([]);
  const [loadingModels, setLoadingModels] = useState(false);
  const [modelError, setModelError] = useState('');
  const [customModel, setCustomModel] = useState(false);
  const manualRef = useRef(false);

  useEffect(() => {
    if (manualRef.current) {
      manualRef.current = false;
      return;
    }
    let cancelled = false;
    const timer = setTimeout(() => {
      setLoadingModels(true);
      setModelError('');

      (async () => {
        const encryptedKey = await encryptKeyForRequest(draft.aiApiKey, api);
        return api.aiModels({
          provider: draft.aiProvider,
          baseUrl: draft.aiBaseUrl,
          apiKey: encryptedKey,
        });
      })()
        .then((result) => {
          if (cancelled) return;
          const list = Array.isArray(result?.models) ? result.models : [];
          setModels(list);
          setCustomModel(list.length > 0 && !list.includes(draft.aiModel));
        })
        .catch((error) => {
          if (cancelled) return;
          setModels([]);
          setModelError(error?.message || 'Could not load models.');
          setCustomModel(true);
        })
        .finally(() => {
          if (!cancelled) setLoadingModels(false);
        });
    }, 400);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [draft.aiProvider, draft.aiBaseUrl, draft.aiApiKey]);

  return { models, loadingModels, modelError, customModel, setCustomModel };
}
