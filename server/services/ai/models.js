export async function fetchOllamaModels(baseUrl, apiKey) {
  const headers = {};
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
  const response = await fetch(`${baseUrl.replace(/\/+$/, '')}/api/tags`, {
    headers,
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`Ollama returned HTTP ${response.status}.`);
  const data = await response.json();
  return Array.isArray(data?.models)
    ? data.models.map((model) => model?.name).filter(Boolean)
    : [];
}

export async function fetchOpenAIModels(baseUrl, apiKey) {
  const headers = {};
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
  const response = await fetch(`${baseUrl.replace(/\/+$/, '')}/models`, {
    headers,
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`The provider returned HTTP ${response.status}.`);
  const data = await response.json();
  return Array.isArray(data?.data)
    ? data.data.map((model) => model?.id).filter(Boolean).sort()
    : [];
}

export async function listModels({ provider, baseUrl, apiKey }) {
  const useOpenAI = provider !== 'ollama';
  const models = useOpenAI
    ? await fetchOpenAIModels(baseUrl, apiKey)
    : await fetchOllamaModels(baseUrl, apiKey);
  return [...new Set(models)];
}
