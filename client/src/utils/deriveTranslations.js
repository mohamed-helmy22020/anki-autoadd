import { badgeClassName } from './badgeClassName.js';

const BADGES = {
  libre: 'LibreTranslate',
  google: 'Google Translate',
  bing: 'Bing Translate',
};

const ORDER_AFTER_MAIN = {
  libre: ['google', 'bing'],
  google: ['bing', 'libre'],
  bing: ['google', 'libre'],
};

export function deriveWordTranslations(state, settings, extras) {
  const mainProvider = settings.mainTranslationProvider;
  const enabled = (key) => settings.providers?.[key] ?? true;
  const order = [mainProvider, ...ORDER_AFTER_MAIN[mainProvider]];

  const providers = order
    .filter((key) => enabled(key))
    .map((key) => describeProvider(state.providers?.[key], key));

  const libre = state.providers?.libre;
  const libreResult = enabled('libre') && libre?.status === 'done' ? libre.result : null;
  const alternatives = libreResult?.alternatives ?? [];

  const translations = [
    ...providers.filter((provider) => provider.status === 'done').map((provider) => provider.text),
    ...alternatives,
    ...extras,
  ];

  return { providers, alternatives, translations };
}

function describeProvider(entry, key) {
  const base = { key, badge: BADGES[key], badgeClass: badgeClassName(key) };
  if (entry?.status === 'done') {
    return { ...base, status: 'done', text: entry.result?.translatedText ?? null };
  }
  if (entry?.status === 'error') {
    return { ...base, status: 'error', error: entry.error ?? 'Translation failed.' };
  }
  return { ...base, status: 'loading' };
}
