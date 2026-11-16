import { NextResponse } from 'next/server';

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

async function fetchOllamaModels(baseUrl, apiKey) {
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

async function fetchOpenAIModels(baseUrl, apiKey) {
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

async function handle(request, body) {
  const searchParams = new URL(request.url).searchParams;
  const provider = readParam(body, searchParams, 'provider', 'aiProvider') || 'ollama';
  const baseUrl = readParam(body, searchParams, 'baseUrl', 'aiBaseUrl');
  const apiKey = readParam(body, searchParams, 'apiKey', 'aiApiKey');

  const useOpenAI = provider !== 'ollama';
  const resolvedBaseUrl = (
    baseUrl || (useOpenAI ? 'https://api.openai.com/v1' : 'http://localhost:11434')
  ).replace(/\/+$/, '');

  try {
    const models = useOpenAI
      ? await fetchOpenAIModels(resolvedBaseUrl, apiKey)
      : await fetchOllamaModels(resolvedBaseUrl, apiKey);

    return NextResponse.json({ models: [...new Set(models)] });
  } catch (error) {
    return NextResponse.json(
      { models: [], error: error?.message || 'Could not load models.' },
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
