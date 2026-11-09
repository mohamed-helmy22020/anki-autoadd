export function deriveWordTranslations(state, settings, extras) {
  const libre = state.libre;
  const google = state.google;
  const mainIsGoogle = settings.mainTranslationProvider === 'google';

  const libreText = libre?.translatedText;
  const googleText = google?.translatedText;

  let primaryText = null;
  let primaryBadge = 'Main translation';
  if (mainIsGoogle) {
    if (googleText) {
      primaryText = googleText;
      primaryBadge = 'Google Translate';
    } else if (libreText) {
      primaryText = libreText;
      primaryBadge = 'LibreTranslate';
    }
  } else {
    if (libreText) {
      primaryText = libreText;
      primaryBadge = 'Main translation';
    } else if (googleText) {
      primaryText = googleText;
      primaryBadge = 'Google Translate';
    }
  }

  const secondary =
    libreText && googleText
      ? mainIsGoogle
        ? { text: libreText, badge: 'LibreTranslate' }
        : { text: googleText, badge: 'Google Translate' }
      : null;

  const alternatives = libre?.alternatives ?? [];
  const detectedLanguage = libre?.detectedLanguage?.language;
  const sourceSpeechLang =
    settings.sourceLang === 'auto' ? detectedLanguage ?? null : settings.sourceLang;

  const translations = [
    ...(primaryText ? [primaryText] : []),
    ...(secondary ? [secondary.text] : []),
    ...alternatives,
    ...extras,
  ];

  const mainProviderFailed = mainIsGoogle ? !googleText : !libreText;

  return {
    libre,
    google,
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
