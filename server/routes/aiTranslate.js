import { Router } from 'express';
import { asyncRoute } from '../lib/asyncRoute.js';
import { readParam, resolveAiConfig, DEFAULT_OLLAMA_URL, DEFAULT_OPENAI_URL } from '../services/ai/params.js';
import { decryptAiKey, hasEncryptionSecret, translate } from '../services/ai/index.js';

async function handle(req, res, body) {
  if (req.body?.apiKey !== undefined || Object.prototype.hasOwnProperty.call(req.query ?? {}, 'apiKey')) {
    return res.status(400).json({ error: 'Plaintext AI keys are not accepted.' });
  }
  if (!hasEncryptionSecret()) {
    return res.status(503).json({ error: 'AI encryption is not configured.', setupError: true });
  }

  const searchParams = new URL(req.url, 'http://localhost').searchParams;
  const sentence = readParam(body, searchParams, 'q', 'word', 'text', 'sentence');
  const source = readParam(body, searchParams, 'source', 'sourceLang', 'sourceLanguage') || 'auto';
  const target = readParam(body, searchParams, 'target', 'targetLang', 'targetLanguage');
  const provider = readParam(body, searchParams, 'provider', 'aiProvider') || 'ollama';
  const model = readParam(body, searchParams, 'model', 'aiModel');
  const baseUrl = readParam(body, searchParams, 'baseUrl', 'aiBaseUrl');
  const encryptedKey = readParam(body, searchParams, 'encryptedKey', 'aiApiKey');

  if (!sentence) return res.status(400).json({ error: 'q is required.' });
  if (!target) return res.status(400).json({ error: 'target is required.' });

  const config = resolveAiConfig({ provider, model, baseUrl });
  try {
    const apiKey = decryptAiKey(encryptedKey);
    const translatedText = await translate({
      q: sentence,
      source,
      target,
      ...config,
      apiKey,
    });
    res.json({ translatedText });
  } catch (error) {
    if (error?.message === 'AI key must be encrypted.' || error?.message === 'AI encryption is not configured.') {
      return res.status(400).json({ error: 'Invalid encrypted AI key.' });
    }
    res.status(502).json({ error: error?.message || 'AI translation failed.' });
  }
}

export const aiTranslateRouter = Router();

aiTranslateRouter.get('/', asyncRoute(async (req, res) => {
  await handle(req, res, null);
}));

aiTranslateRouter.post('/', asyncRoute(async (req, res) => {
  let body = null;
  try { body = await req.json?.() ?? req.body; } catch { body = req.body ?? null; }
  await handle(req, res, body ?? req.body);
}));
