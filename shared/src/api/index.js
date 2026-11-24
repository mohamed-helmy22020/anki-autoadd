export { ApiError } from './request.js';
export * from './aiKey.js';
import { translationApi } from './translation.js';
import { metaApi } from './meta.js';
import { ankiApi } from './anki.js';

export const api = {
  ...metaApi,
  ...translationApi,
  ...ankiApi,
};
