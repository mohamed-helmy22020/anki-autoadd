import { useEffect, useState } from 'react';
import { encryptAiKeyForRequest } from '../../lib/aiKeyRequest.js';

export function useAiModels(draft) {
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const encryptedKey = await encryptAiKeyForRequest(draft.aiApiKey);
        const response = await chrome.runtime.sendMessage({
          type: 'ai-models',
          payload: { provider: draft.aiProvider, baseUrl: draft.aiBaseUrl, encryptedKey },
        });
        if (cancelled) return;
        if (response?.ok) setModels(Array.isArray(response.data?.models) ? response.data.models : []);
        else {
          setModels([]);
          setError(response?.error || 'Could not load models.');
        }
      } catch (error) {
        if (!cancelled) {
          setModels([]);
          setError(error?.message || 'AI encryption is not available.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 400);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [draft.aiProvider, draft.aiBaseUrl, draft.aiApiKey]);

  return { models, loading, error };
}
