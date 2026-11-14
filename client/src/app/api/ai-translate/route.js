import { NextResponse } from 'next/server';

const DEFAULT_OLLAMA_URL = 'http://localhost:11434';
const DEFAULT_OPENAI_URL = 'https://api.openai.com/v1';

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

function buildPrompt(sentence, source, target) {
  return `"${sentence}"

Above, you see a text in ${source}. Please translate it to ${target}. Do not print the original text, just the translation. 

Follow the following instructions: 

Ensure the translation accurately reflects the original text’s meaning. 
The translation should have correct grammar, including proper sentence structure, verb conjugation, punctuation, and the correct use of articles. 
The translation should read naturally and fluently as if originally written in the target language. Avoid awkward phrasing or literal translations that sound unnatural. 
Pay special attention to proper nouns and specific terms. Names of people, places, organizations, and other terms that should not be translated must be handled with care to maintain their original meaning and recognition. 
Ensure that the translation maintains the original text’s tone and style."`;
}

async function translateWithOllama({ model, prompt, baseUrl }) {
  const response = await fetch(`${baseUrl.replace(/\/$/, '')}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, prompt, stream: false }),
  });

  if (!response.ok) {
    let detail = '';
    try {
      const errData = await response.json();
      detail = errData?.error ? ` ${errData.error}` : '';
    } catch {
      // Ignore parse errors.
    }
    throw new Error(`Ollama returned HTTP ${response.status}.${detail}`);
  }

  const data = await response.json();
  const text = typeof data?.response === 'string' ? data.response.trim() : '';
  if (!text) throw new Error('Ollama did not return a translation.');
  return text;
}

async function translateWithOpenAI({ model, prompt, baseUrl, apiKey }) {
  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  const response = await fetch(`${baseUrl.replace(/\/$/, '')}/chat/completions`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    let detail = '';
    try {
      const errData = await response.json();
      detail = errData?.error?.message ? ` ${errData.error.message}` : errData?.error ? ` ${errData.error}` : '';
    } catch {
      // Ignore parse errors.
    }
    throw new Error(`OpenAI returned HTTP ${response.status}.${detail}`);
  }

  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content?.trim?.() ?? '';
  if (!text) throw new Error('OpenAI did not return a translation.');
  return text;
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

  const sourceLabel = source === 'auto' ? 'the original language' : source;
  const prompt = buildPrompt(sentence, sourceLabel, target);

  const resolvedProvider = provider === 'openai' ? 'openai' : 'ollama';
  const resolvedModel = model || (resolvedProvider === 'openai' ? 'gpt-4o-mini' : 'llama3.2');
  const resolvedBaseUrl = (baseUrl || (resolvedProvider === 'openai' ? DEFAULT_OPENAI_URL : DEFAULT_OLLAMA_URL)).replace(/\/$/, '');

  try {
    const translatedText =
      resolvedProvider === 'openai'
        ? await translateWithOpenAI({ model: resolvedModel, prompt, baseUrl: resolvedBaseUrl, apiKey })
        : await translateWithOllama({ model: resolvedModel, prompt, baseUrl: resolvedBaseUrl });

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
