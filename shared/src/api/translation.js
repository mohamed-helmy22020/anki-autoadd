import { translateLibre } from './translationLibre.js';
import { translateGoogle } from './translationGoogle.js';
import { translateBing } from './translationBing.js';
import { aiTranslate, aiModels } from './translationAi.js';

export const translationApi = {
  translate: (options) => translateLibre(options),
  googleTranslate: (options) => translateGoogle(options),
  bingTranslate: (options) => translateBing(options),
  aiTranslate: (options) => aiTranslate(options),
  aiModels: (options) => aiModels(options),
};
