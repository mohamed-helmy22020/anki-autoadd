export const DEFAULT_OLLAMA_URL = 'http://localhost:11434';
export const DEFAULT_OPENAI_URL = 'https://api.openai.com/v1';

export function readParam(body, searchParams, ...names) {
  for (const name of names) {
    const fromBody = body?.[name];
    if (fromBody !== undefined && fromBody !== null && String(fromBody).trim() !== '') {
      return String(fromBody).trim();
    }
    const fromQuery = searchParams.get(name);
    if (fromQuery !== null && fromQuery.trim() !== '') {
      return fromQuery.trim();
    }
  }
  return '';
}

export function resolveAiConfig({ provider, model, baseUrl }) {
  const useOpenAI = provider !== 'ollama';
  const fallbackModel = useOpenAI ? 'gpt-4o-mini' : 'llama3.2';
  const fallbackUrl = useOpenAI ? DEFAULT_OPENAI_URL : DEFAULT_OLLAMA_URL;

  return {
    provider: useOpenAI ? 'openai' : 'ollama',
    model: model || fallbackModel,
    baseUrl: (baseUrl || fallbackUrl).replace(/\/+$/, ''),
  };
}
