import { Router } from 'express';
import { asyncRoute } from '../../lib/asyncRoute.js';
import { HttpError } from '../../lib/http.js';
import { requireString } from '../../lib/requireString.js';
import { addNote } from '../../services/anki/index.js';

export const notesRouter = Router();

notesRouter.post(
  '/',
  asyncRoute(async (req, res) => {
    const body = req.body ?? {};

    const word = requireString(body.word, 'word');
    const translation = requireString(body.translation, 'translation');
    const deck = requireString(body.deck, 'deck');
    const noteType = requireString(body.noteType, 'noteType');
    const frontField = requireString(body.frontField, 'frontField');
    const backField = requireString(body.backField, 'backField');

    if (frontField === backField) {
      throw new HttpError(400, 'The front and back fields must be different.');
    }

    const tags = Array.isArray(body.tags)
      ? body.tags.map((tag) => String(tag).trim()).filter(Boolean)
      : [];

    const created = await addNote({
      word,
      translation,
      deck,
      noteType,
      frontField,
      backField,
      tags,
    });

    res.status(201).json(created);
  }),
);
