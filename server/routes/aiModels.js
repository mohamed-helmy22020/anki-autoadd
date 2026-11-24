import { Router } from 'express';
import { asyncRoute } from '../lib/asyncRoute.js';
import { readParam, DEFAULT_OPENAI_URL, DEFAULT_OLLAMA_URL } from '../services/ai/params.js';
import { decryptAiKey, hasEncryptionSecret, listModels } from '../services/ai/index.js';

async function handle(req, res, body) {
  if (req.body?.apiKey !== undefined || (req.query && Object.prototype.hasOwnProperty.call(req.query, 'apiKey'))) {
    return res.status(400).json({ error: 'Plaintext AI keys are not accepted.' });
  }
  if (!hasEncryptionSecret()) {
    return res.status(503).json({ error: 'AI encryption is not configured.', setupError: true });
  }

  const searchParams = new URL(req.url, 'http://localhost').searchParams;
  const provider = readParam(body, searchParams, 'provider', 'aiProvider') || 'ollama';
  const baseUrl = readParam(body, searchParams, 'baseUrl', 'aiBaseUrl');
  const encryptedKey = readParam(body, searchParams, 'encryptedKey', 'aiApiKey');

  const useOpenAI = provider !== 'ollama';
  const resolvedBaseUrl = (baseUrl || (useOpenAI ? DEFAULT_OPENAI_URL : DEFAULT_OLLAMA_URL)).replace(/\/+$/, '');
  try {
    const apiKey = decryptAiKey(encryptedKey);
    const models = await listModels({ provider, baseUrl: resolvedBaseUrl, apiKey });
    res.json({ models: [...new Set(models)] });
  } catch (error) {
    if (error?.message === 'AI key must be encrypted.' || error?.message === 'AI encryption is not configured.') {
      return res.status(400).json({ models: [], error: 'Invalid encrypted AI key.' });
    }
    res.status(502).json({ models: [], error: error?.message || 'Could not load models.' });
  }
}

export const aiModelsRouter = Router();

aiModelsRouter.get('/', asyncRoute(async (req, res) => {
  await handle(req, res, null);
}));

aiModelsRouter.post('/', asyncRoute(async (req, res) => {
  await handle(req, res, req.body);
}));
