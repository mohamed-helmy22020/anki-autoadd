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
  const texts = {
    libre: state.libre?.translatedText ?? null,
    google: state.google?.translatedText ?? null,
    bing: state.bing?.translatedText ?? null,
  };

  const available = Object.keys(BADGES).filter((key) => texts[key]);
  const enabled = (key) => settings.providers?.[key] ?? true;
  const order = [mainProvider, ...ORDER_AFTER_MAIN[mainProvider]];
  const providers = order
    .filter((key) => enabled(key) && texts[key])
    .map((key) => ({ key, text: texts[key], badge: BADGES[key] }));

  const alternatives = enabled('libre') ? state.libre?.alternatives ?? [] : [];
  const detectedLanguage = state.libre?.detectedLanguage?.language;
  const sourceSpeechLang =
    settings.sourceLang === 'auto' ? detectedLanguage ?? null : settings.sourceLang;

  const primaryText = providers[0]?.text ?? null;
  const mainProviderFailed = !texts[mainProvider];

  const translations = [
    ...providers.map((provider) => provider.text),
    ...alternatives,
    ...extras,
  ];

  return {
    providers,
    alternatives,
    detectedLanguage,
    sourceSpeechLang,
    translations,
    mainProviderFailed,
  };
}
