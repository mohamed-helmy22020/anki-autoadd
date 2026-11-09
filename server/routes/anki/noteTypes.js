import { Router } from 'express';
import { asyncRoute } from '../../lib/asyncRoute.js';
import { requireString } from '../../lib/requireString.js';
import { getNoteTypeFields, listNoteTypes } from '../../services/anki/index.js';

export const noteTypesRouter = Router();

noteTypesRouter.get(
  '/',
  asyncRoute(async (req, res) => {
    res.json(await listNoteTypes());
  }),
);

noteTypesRouter.get(
  '/:name/fields',
  asyncRoute(async (req, res) => {
    const name = requireString(req.params.name, 'name');
    const fields = await getNoteTypeFields(name);
    res.json({ name, fields });
  }),
);
