import {
  DEFAULT_SOURCE,
  DEFAULT_TARGET,
  isSourceLanguage,
  isTargetLanguage,
} from '../settings/languages.js';

export function resolvePair({ source, target, recentSource, recentTarget, settingsTarget }) {
  return {
    source: [source, recentSource, DEFAULT_SOURCE].find(isSourceLanguage),
    target: [target, recentTarget, settingsTarget, DEFAULT_TARGET].find(isTargetLanguage),
  };
}
