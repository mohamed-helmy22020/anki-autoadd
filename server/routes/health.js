import { Router } from 'express';
import { asyncRoute } from '../lib/asyncRoute.js';
import { listDecks } from '../services/anki/index.js';
import { listLanguages } from '../services/libretranslate/index.js';

export const healthRouter = Router();

healthRouter.get(
  '/',
  asyncRoute(async (req, res) => {
    const [libreTranslate, anki] = await Promise.allSettled([
      listLanguages({ force: true, timeout: 4000 }),
      listDecks({ timeout: 4000 }),
    ]);

    res.json({
      libretranslate: {
        ok: libreTranslate.status === 'fulfilled',
        error: libreTranslate.status === 'rejected' ? libreTranslate.reason.message : null,
      },
      anki: {
        ok: anki.status === 'fulfilled',
        error: anki.status === 'rejected' ? anki.reason.message : null,
      },
    });
  }),
);
