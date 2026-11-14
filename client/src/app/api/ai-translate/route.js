import { NextResponse } from 'next/server';
import { createCache } from './cache.js';
import { translateWithOllama } from './ollama.js';
import { translateWithOpenAI } from './openai.js';
import { buildPrompt } from './prompt.js';

const DEFAULT_OLLAMA_URL = 'http://localhost:11434';
const DEFAULT_OPENAI_URL = 'https://api.openai.com/v1';
const cache = createCache();

function readParam(body, searchParams, ...names) {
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

function resolveConfig({ provider, model, baseUrl }) {
  const useOpenAI = provider !== 'ollama';
  const fallbackModel = useOpenAI ? 'gpt-4o-mini' : 'llama3.2';
  const fallbackUrl = useOpenAI ? DEFAULT_OPENAI_URL : DEFAULT_OLLAMA_URL;

  return {
    useOpenAI,
    model: model || fallbackModel,
    baseUrl: (baseUrl || fallbackUrl).replace(/\/+$/, ''),
  };
}

async function handle(request, body) {
  const searchParams = new URL(request.url).searchParams;

  const sentence = readParam(body, searchParams, 'q', 'word', 'text', 'sentence');
  const source = readParam(body, searchParams, 'source', 'sourceLang', 'sourceLanguage') || 'auto';
  const target = readParam(body, searchParams, 'target', 'targetLang', 'targetLanguage');
  const provider = readParam(body, searchParams, 'provider', 'aiProvider') || 'ollama';
  const model = readParam(body, searchParams, 'model', 'aiModel');
  const baseUrl = readParam(body, searchParams, 'baseUrl', 'aiBaseUrl');
  const apiKey = readParam(body, searchParams, 'apiKey', 'aiApiKey');

  if (!sentence) {
    return NextResponse.json({ error: 'q is required.' }, { status: 400 });
  }
  if (!target) {
    return NextResponse.json({ error: 'target is required.' }, { status: 400 });
  }

  const prompt = buildPrompt(sentence, source, target);
  const config = resolveConfig({ provider, model, baseUrl });

  try {
    const cacheKey = JSON.stringify({
      q: sentence,
      source,
      target,
      provider: config.useOpenAI ? 'openai' : 'ollama',
      model: config.model,
      baseUrl: config.baseUrl,
    });

    const translatedText = await cache.get(cacheKey, () =>
      config.useOpenAI
        ? translateWithOpenAI({ ...config, prompt, apiKey })
        : translateWithOllama({ ...config, prompt }),
    );

    return NextResponse.json({ translatedText });
  } catch (error) {
    return NextResponse.json(
      { error: error?.message || 'AI translation failed.' },
      { status: 502 },
    );
  }
}

export async function GET(request) {
  return handle(request, null);
}

export async function POST(request) {
  let body = null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }
  return handle(request, body);
}
