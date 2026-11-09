import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// The repo keeps a single .env at the root. `npm run dev -w server` runs with
// the server folder as cwd, so point dotenv at the root explicitly.
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });
dotenv.config({ path: path.resolve(__dirname, '.env') });

const trimUrl = (value, fallback) => (value || fallback).replace(/\/+$/, '');

const splitTags = (value) =>
  (value || '')
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);

export const config = {
  port: Number(process.env.PORT) || 3000,
  libreTranslate: {
    url: trimUrl(process.env.LIBRETRANSLATE_URL, 'http://localhost:5000'),
    apiKey: process.env.LIBRETRANSLATE_API_KEY || '',
  },
  ankiConnect: {
    url: trimUrl(process.env.ANKI_CONNECT_URL, 'http://localhost:8765'),
    apiKey: process.env.ANKI_CONNECT_API_KEY || '',
  },
  defaults: {
    sourceLang: process.env.DEFAULT_SOURCE_LANG || 'en',
    targetLang: process.env.DEFAULT_TARGET_LANG || 'ar',
    deck: process.env.DEFAULT_DECK || 'Default',
    noteType: process.env.DEFAULT_NOTE_TYPE || 'Basic',
    frontField: process.env.DEFAULT_FRONT_FIELD || 'Front',
    backField: process.env.DEFAULT_BACK_FIELD || 'Back',
    tags: splitTags(process.env.DEFAULT_TAGS || 'anki-autoadd'),
  },
};
