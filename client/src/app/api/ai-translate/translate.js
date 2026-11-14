import { createCache } from './cache.js';
import { translateWithOllama } from './ollama.js';
import { translateWithOpenAI } from './openai.js';
import { buildPrompt } from './prompt.js';

const cache = createCache();

export async function translate({ q, source, target, provider, model, baseUrl, apiKey }) {
  const useOpenAI = provider !== 'ollama';
  const key = JSON.stringify({
    q,
    source,
    target,
    provider: useOpenAI ? 'openai' : 'ollama',
    model,
    baseUrl,
  });

  return cache.get(key, async () => {
    const prompt = buildPrompt(q, source, target);

    return useOpenAI
      ? translateWithOpenAI({ model, prompt, baseUrl, apiKey })
      : translateWithOllama({ model, prompt, baseUrl });
  });
}
