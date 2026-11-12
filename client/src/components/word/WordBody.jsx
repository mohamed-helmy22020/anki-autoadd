'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAddNote } from '../../hooks/useAddNote.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { useApp } from '../../context/AppContext.jsx';
import { useSaved } from '../../context/SavedContext.jsx';
import { languageName } from '../../utils/languageName.js';
import { deriveWordTranslations } from '../../utils/deriveTranslations.js';
import { parseTags } from '../../settings/index.js';
import { addRecentWord } from '../../storage/recent.js';
import { EditNoteDialog } from './EditNoteDialog.jsx';
import { LoadingCards } from './LoadingCards.jsx';
import { ManualTranslation } from './ManualTranslation.jsx';
import { TranslationError } from './TranslationError.jsx';
import { TranslationGrid } from './TranslationGrid.jsx';
import { WordFooter } from './WordFooter.jsx';

export function WordBody({ word, routeWord = word, sourceLang: sourceProp, targetLang: targetProp, alternatives: alternativesProp, initial, routeBase = 'sentence' }) {
  const { settings, languages, notify } = useApp();
  const { save: saveEntry } = useSaved();
  const router = useRouter();
  const [attempt, setAttempt] = useState(0);
  const [extras, setExtras] = useState([]);
  const [editTarget, setEditTarget] = useState(null);

  const effectiveSettings = {
    ...settings,
    sourceLang: sourceProp ?? settings.sourceLang,
    targetLang: targetProp ?? settings.targetLang,
    alternativesCount: alternativesProp ?? settings.alternativesCount,
  };

  const state = useTranslation({
    word,
    sourceLang: effectiveSettings.sourceLang,
    targetLang: effectiveSettings.targetLang,
    alternatives: effectiveSettings.alternativesCount,
    mainProvider: effectiveSettings.mainTranslationProvider,
    attempt,
    initial: attempt === 0 ? initial : undefined,
  });

  useEffect(() => {
    setExtras([]);
  }, [word]);

  useEffect(() => {
    if (alternativesProp !== undefined && settings.alternativesCount !== alternativesProp) {
      const params = new URLSearchParams({
        source: sourceProp ?? settings.sourceLang,
        target: targetProp ?? settings.targetLang,
        alternatives: String(settings.alternativesCount),
      });
      router.replace(`/${routeBase}/${encodeURIComponent(routeWord)}?${params}`);
    }
  }, [settings.alternativesCount, alternativesProp, routeWord, sourceProp, targetProp, router, settings.sourceLang, settings.targetLang]);

  useEffect(() => {
    if (word && (initial?.libre || initial?.google)) {
      addRecentWord(word);
    }
  }, [word, initial]);

  const {
    primaryText,
    primaryBadge,
    secondary,
    bing,
    alternatives,
    detectedLanguage,
    translations,
    mainProviderFailed,
  } = deriveWordTranslations(state, effectiveSettings, extras);

  const refresh = () => setAttempt((value) => value + 1);

  const saveTranslation = (text) => {
    saveEntry({
      word,
      translation: text,
      deck: effectiveSettings.deck,
      noteType: effectiveSettings.noteType,
      frontField: effectiveSettings.frontField,
      backField: effectiveSettings.backField,
      tags: parseTags(effectiveSettings.tags),
    });
  };

  const { addStates, addTranslation, addCustom } = useAddNote({ word, settings: effectiveSettings, notify });

  if (state.loading && !state.libre && !state.google && !state.bing) return <LoadingCards />;

  if (state.error) {
    return <TranslationError word={word} error={state.error} onRetry={refresh} />;
  }

  if (!primaryText) return null;

  return (
    <>
      {mainProviderFailed && !state.loading && (
        <div className="service-warning" role="status">
          <strong>Heads up.</strong> The selected main provider is unavailable; showing the other
          translation.
        </div>
      )}

      <TranslationGrid
        mainText={primaryText}
        mainBadge={primaryBadge}
        secondary={secondary}
        bing={bing}
        alternatives={alternatives}
        extras={extras}
        addStates={addStates}
        lang={effectiveSettings.targetLang}
        voiceName={effectiveSettings.targetVoice}
        rate={effectiveSettings.speechRate}
        pitch={effectiveSettings.speechPitch}
        volume={effectiveSettings.speechVolume}
        onAdd={addTranslation}
        onEdit={(text) => setEditTarget(text)}
        onSave={saveTranslation}
      />

      <ManualTranslation
        key={word}
        existing={translations}
        onAdd={(text) => setExtras((current) => [...current, text])}
      />

      <EditNoteDialog
        open={editTarget !== null}
        onClose={() => setEditTarget(null)}
        initialFront={word}
        initialBack={editTarget ?? ''}
        onSubmit={(front, back) => addCustom(front, back, editTarget ?? back)}
      />

      <WordFooter settings={effectiveSettings} />
    </>
  );
}
