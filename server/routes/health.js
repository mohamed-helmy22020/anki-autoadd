import { Router } from 'express';
import { asyncRoute } from '../lib/asyncRoute.js';
import { createCache } from '../lib/cache.js';
import { listDecks } from '../services/anki/index.js';
import { listLanguages } from '../services/libretranslate/index.js';

const healthCache = createCache(10 * 1000);

export const healthRouter = Router();

healthRouter.get(
  '/',
  asyncRoute(async (req, res) => {
    const result = await healthCache.get('health', async () => {
      const [libreTranslate, anki] = await Promise.allSettled([
        listLanguages({ force: true, timeout: 2000 }),
        listDecks({ timeout: 2000 }),
      ]);

      return {
        libretranslate: {
          ok: libreTranslate.status === 'fulfilled',
          error: libreTranslate.status === 'rejected' ? libreTranslate.reason.message : null,
        },
        anki: {
          ok: anki.status === 'fulfilled',
          error: anki.status === 'rejected' ? anki.reason.message : null,
        },
      };
    });

    res.json(result);
  }),
);
