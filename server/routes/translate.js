import { Router } from 'express';
import { asyncRoute } from '../lib/asyncRoute.js';
import { requireString } from '../lib/requireString.js';
import { translate } from '../services/libretranslate/index.js';

export const translateRouter = Router();

translateRouter.get(
  '/',
  asyncRoute(async (req, res) => {
    const word = requireString(req.query.q, 'q');
    const source = requireString(req.query.source, 'source');
    const target = requireString(req.query.target, 'target');
    const requested = Number.parseInt(req.query.alternatives, 10);
    const alternatives = Number.isFinite(requested) ? Math.min(Math.max(requested, 0), 5) : 3;

    const result = await translate({ q: word, source, target, alternatives });

    res.json({
      word,
      source,
      target,
      ...result,
    });
  }),
);
