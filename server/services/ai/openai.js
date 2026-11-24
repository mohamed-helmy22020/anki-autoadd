import { providerError } from './readError.js';
import { cleanTranslation, SYSTEM_PROMPT } from './prompt.js';

export async function translateWithOpenAI({ model, prompt, baseUrl, apiKey }) {
  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  const response = await fetch(`${baseUrl.replace(/\/+$/, '')}/chat/completions`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ],
      temperature: 0.2,
    }),
    signal: AbortSignal.timeout(60_000),
  });

  if (!response.ok) throw await providerError(response, 'The AI provider');

  const data = await response.json();
  const text = cleanTranslation(data?.choices?.[0]?.message?.content);
  if (!text) throw new Error('The AI provider did not return a translation.');
  return text;
}
