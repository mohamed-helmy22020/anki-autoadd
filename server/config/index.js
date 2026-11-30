import './env.js';
import { buildDefaults } from './defaults.js';

const trimUrl = (value, fallback) => (value || fallback).replace(/\/+$/, '');

export const config = {
  port: Number(process.env.PORT) || 5011,
  libreTranslate: {
    url: trimUrl(process.env.LIBRETRANSLATE_URL, 'http://localhost:5000'),
    apiKey: process.env.LIBRETRANSLATE_API_KEY || '',
  },
  ankiConnect: {
    url: trimUrl(process.env.ANKI_CONNECT_URL, 'http://localhost:8765'),
    apiKey: process.env.ANKI_CONNECT_API_KEY || '',
  },
  defaults: buildDefaults(),
};
