import { Router } from 'express';
import { asyncRoute } from '../lib/asyncRoute.js';
import { encryptAiKey, hasEncryptionSecret } from '../services/ai/index.js';

export const aiKeyRouter = Router();

aiKeyRouter.post(
  '/encrypt',
  asyncRoute(async (req, res) => {
    if (!hasEncryptionSecret()) {
      return res.status(503).json({ error: 'AI encryption is not configured.', setupError: true });
    }

    const apiKey = String(req.body?.apiKey ?? '').trim();
    if (!apiKey) {
      return res.json({ encryptedKey: '' });
    }

    res.json({ encryptedKey: encryptAiKey(apiKey) });
  }),
);
