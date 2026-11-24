import { useEffect, useState } from 'react';
import { encryptAiKeyForRequest } from '../../lib/aiKeyRequest.js';

export function useAiModels(draft) {
  const [models, setModels] = useState([]);
  const [loadingModels, setLoadingModels] = useState(false);
  const [modelError, setModelError] = useState('');
  const [customModel, setCustomModel] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoadingModels(true);
      setModelError('');
      try {
        const encryptedKey = await encryptAiKeyForRequest(draft.aiApiKey);
        const response = await chrome.runtime.sendMessage({
          type: 'ai-models',
          payload: { provider: draft.aiProvider, baseUrl: draft.aiBaseUrl, encryptedKey },
        });
        if (cancelled) return;
        if (response?.ok) {
          const list = Array.isArray(response.data?.models) ? response.data.models : [];
          setModels(list);
          setCustomModel(list.length > 0 && !list.includes(draft.aiModel));
        } else {
          setModels([]);
          setModelError(response?.error || 'Could not load models.');
          setCustomModel(true);
        }
      } catch (error) {
        if (!cancelled) {
          setModels([]);
          setModelError(error?.message || 'AI encryption is not available.');
          setCustomModel(true);
        }
      } finally {
        if (!cancelled) setLoadingModels(false);
      }
    }, 400);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [draft.aiProvider, draft.aiBaseUrl, draft.aiApiKey]);

  return { models, loadingModels, modelError, customModel, setCustomModel };
}
