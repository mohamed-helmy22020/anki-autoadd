import { providerError } from './readError.js';
import { cleanTranslation, SYSTEM_PROMPT } from './prompt.js';

export async function translateWithOllama({ model, prompt, baseUrl }) {
  const response = await fetch(`${baseUrl.replace(/\/+$/, '')}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      prompt,
      system: SYSTEM_PROMPT,
      stream: false,
      options: { temperature: 0.2 },
    }),
    signal: AbortSignal.timeout(60_000),
  });

  if (!response.ok) throw await providerError(response, 'Ollama');

  const data = await response.json();
  const text = cleanTranslation(data?.response);
  if (!text) throw new Error('Ollama did not return a translation.');
  return text;
}
