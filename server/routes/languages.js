import { Router } from 'express';
import { asyncRoute } from '../lib/asyncRoute.js';
import { listLanguages } from '../services/libretranslate/index.js';

export const languagesRouter = Router();

languagesRouter.get(
  '/',
  asyncRoute(async (req, res) => {
    res.json(await listLanguages());
  }),
);
