import { Router } from 'express';
import { asyncRoute } from '../../lib/asyncRoute.js';
import { listDecks } from '../../services/anki/index.js';

export const decksRouter = Router();

decksRouter.get(
  '/',
  asyncRoute(async (req, res) => {
    res.json(await listDecks());
  }),
);
