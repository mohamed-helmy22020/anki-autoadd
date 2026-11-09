import { ankiApi } from './anki.js';
import { metaApi } from './meta.js';
import { translationApi } from './translation.js';

export { ApiError } from './request.js';

export const api = {
  ...metaApi,
  ...translationApi,
  ...ankiApi,
};
