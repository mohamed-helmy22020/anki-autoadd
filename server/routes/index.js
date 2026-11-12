import { Router } from 'express';
import { ankiRouter } from './anki/index.js';
import { bingTranslateRouter } from './bingTranslate.js';
import { configRouter } from './config.js';
import { googleTranslateRouter } from './googleTranslate.js';
import { healthRouter } from './health.js';
import { languagesRouter } from './languages.js';
import { translateRouter } from './translate.js';

export const api = Router();

api.use('/config', configRouter);
api.use('/bing-translate', bingTranslateRouter);
api.use('/google-translate', googleTranslateRouter);
api.use('/health', healthRouter);
api.use('/languages', languagesRouter);
api.use('/translate', translateRouter);
api.use('/anki', ankiRouter);

api.use((req, res) => {
  res.status(404).json({ error: `Unknown API route: ${req.method} ${req.originalUrl}` });
});
