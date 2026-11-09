import { Router } from 'express';
import { decksRouter } from './decks.js';
import { notesRouter } from './notes.js';
import { noteTypesRouter } from './noteTypes.js';

export const ankiRouter = Router();

ankiRouter.use('/decks', decksRouter);
ankiRouter.use('/note-types', noteTypesRouter);
ankiRouter.use('/notes', notesRouter);
