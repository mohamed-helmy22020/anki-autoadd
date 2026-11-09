import { Router } from 'express';
import { config } from '../config.js';
import { HttpError } from '../lib/http.js';
import { listLanguages, translate } from '../services/libretranslate.js';
import {
  addNote,
  getNoteTypeFields,
  listDecks,
  listNoteTypes,
} from '../services/anki.js';

const asyncRoute = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

const requireString = (value, name) => {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new HttpError(400, `"${name}" is required.`);
  }
  return value.trim();
};

export const api = Router();

api.get('/config', (req, res) => {
  res.json({
    defaults: {
      ...config.defaults,
      // The client stores tags as one comma-separated string.
      tags: config.defaults.tags.join(', '),
    },
  });
});

api.get(
  '/health',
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

api.get(
  '/languages',
  asyncRoute(async (req, res) => {
    const languages = await listLanguages();
    res.json(languages);
  }),
);

api.get(
  '/translate',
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

api.get(
  '/anki/decks',
  asyncRoute(async (req, res) => {
    res.json(await listDecks());
  }),
);

api.get(
  '/anki/note-types',
  asyncRoute(async (req, res) => {
    res.json(await listNoteTypes());
  }),
);

api.get(
  '/anki/note-types/:name/fields',
  asyncRoute(async (req, res) => {
    const name = requireString(req.params.name, 'name');
    const fields = await getNoteTypeFields(name);
    res.json({ name, fields });
  }),
);

api.post(
  '/anki/notes',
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

api.use((req, res) => {
  res.status(404).json({ error: `Unknown API route: ${req.method} ${req.originalUrl}` });
});
