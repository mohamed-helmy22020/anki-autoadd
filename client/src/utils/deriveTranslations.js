export function deriveWordTranslations(state, settings, extras) {
  const libre = state.libre;
  const google = state.google;
  const bing = state.bing;
  const mainIsBing = settings.mainTranslationProvider === 'bing';
  const mainIsGoogle = settings.mainTranslationProvider === 'google';

  const libreText = libre?.translatedText;
  const googleText = google?.translatedText;
  const bingText = bing?.translatedText;

  const mainText = mainIsBing
    ? bingText
    : mainIsGoogle
      ? googleText
      : libreText;
  const mainBadge = mainIsBing
    ? 'Bing Translate'
    : mainIsGoogle
      ? 'Google Translate'
      : 'Main translation';

  let primaryText = null;
  let primaryBadge = mainBadge;
  if (mainText) {
    primaryText = mainText;
  } else if (mainIsBing) {
    if (googleText) {
      primaryText = googleText;
      primaryBadge = 'Google Translate';
    } else if (libreText) {
      primaryText = libreText;
      primaryBadge = 'LibreTranslate';
    }
  } else if (mainIsGoogle) {
    if (libreText) {
      primaryText = libreText;
      primaryBadge = 'LibreTranslate';
    } else if (bingText) {
      primaryText = bingText;
      primaryBadge = 'Bing Translate';
    }
  } else if (googleText) {
    primaryText = googleText;
    primaryBadge = 'Google Translate';
  } else if (bingText) {
    primaryText = bingText;
    primaryBadge = 'Bing Translate';
  }

  const secondary = mainIsBing
    ? libreText
      ? { text: libreText, badge: 'LibreTranslate' }
      : googleText
        ? { text: googleText, badge: 'Google Translate' }
        : null
    : libreText && googleText
      ? mainIsGoogle
        ? { text: libreText, badge: 'LibreTranslate' }
        : { text: googleText, badge: 'Google Translate' }
      : null;

  const alternatives = libre?.alternatives ?? [];
  const detectedLanguage = libre?.detectedLanguage?.language;
  const sourceSpeechLang =
    settings.sourceLang === 'auto' ? detectedLanguage ?? null : settings.sourceLang;

  const isBingPrimary = primaryText === bingText;
  const isBingSecondary = secondary?.text === bingText;
  const bingCard = bingText && !isBingPrimary && !isBingSecondary
    ? { text: bingText, badge: 'Bing Translate' }
    : null;

  const translations = [
    ...(primaryText ? [primaryText] : []),
    ...(secondary ? [secondary.text] : []),
    ...(bingCard ? [bingCard.text] : []),
    ...alternatives,
    ...extras,
  ];

  const mainProviderFailed = !mainText;

  return {
    libre,
    google,
    bing: bingCard,
    primaryText,
    primaryBadge,
    secondary,
    alternatives,
    detectedLanguage,
    sourceSpeechLang,
    translations,
    mainProviderFailed,
  };
}
