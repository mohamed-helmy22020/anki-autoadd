export const AI_PRESETS = [
  {
    key: 'ollama',
    label: 'Ollama (local)',
    provider: 'ollama',
    baseUrl: 'http://localhost:11434',
    model: 'llama3.2',
    models: ['llama3.2', 'llama3.1', 'qwen2.5', 'mistral', 'gemma2'],
  },
  {
    key: 'openai',
    label: 'OpenAI / ChatGPT',
    provider: 'openai',
    baseUrl: 'https://api.openai.com/v1',
    model: 'gpt-4o-mini',
    models: ['gpt-4o-mini', 'gpt-4o', 'gpt-4.1-mini', 'o4-mini'],
  },
  {
    key: 'openrouter',
    label: 'OpenRouter',
    provider: 'openai',
    baseUrl: 'https://openrouter.ai/api/v1',
    model: 'openai/gpt-4o-mini',
    models: [
      'openai/gpt-4o-mini',
      'anthropic/claude-3.5-sonnet',
      'google/gemini-2.0-flash-001',
      'meta-llama/llama-3.3-70b-instruct',
    ],
  },
  {
    key: 'groq',
    label: 'Groq',
    provider: 'openai',
    baseUrl: 'https://api.groq.com/openai/v1',
    model: 'llama-3.3-70b-versatile',
    models: ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant', 'mixtral-8x7b-32768'],
  },
  {
    key: 'lmstudio',
    label: 'LM Studio (local)',
    provider: 'openai',
    baseUrl: 'http://localhost:1234/v1',
    model: 'local-model',
    models: [],
  },
  {
    key: 'custom',
    label: 'Custom OpenAI-compatible',
    provider: 'openai',
    baseUrl: '',
    model: '',
    models: [],
  },
];

function normalizeUrl(value) {
  return String(value ?? '').trim().replace(/\/+$/, '');
}

export function findAiPreset(draft) {
  const baseUrl = normalizeUrl(draft?.aiBaseUrl);
  return (
    AI_PRESETS.find(
      (preset) =>
        preset.key !== 'custom' &&
        preset.provider === draft?.aiProvider &&
        normalizeUrl(preset.baseUrl) === baseUrl,
    ) ?? AI_PRESETS[AI_PRESETS.length - 1]
  );
}
