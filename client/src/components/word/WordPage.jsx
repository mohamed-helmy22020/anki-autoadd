'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useAddNote } from '../../hooks/useAddNote.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { languageName } from '../../utils/languageName.js';
import { safeDecode } from '../../utils/safeDecode.js';
import { deriveWordTranslations } from '../../utils/deriveTranslations.js';
import { addRecentWord } from '../../storage/recent.js';
import { EditNoteDialog } from './EditNoteDialog.jsx';
import { LoadingCards } from './LoadingCards.jsx';
import { ManualTranslation } from './ManualTranslation.jsx';
import { TranslationError } from './TranslationError.jsx';
import { TranslationGrid } from './TranslationGrid.jsx';
import { WordFooter } from './WordFooter.jsx';
import { WordHeader } from './WordHeader.jsx';

export function WordPage({
  settings,
  languages,
  notify,
  word: wordProp,
  sourceLang: sourceProp,
  targetLang: targetProp,
  alternatives: alternativesProp,
  initial,
}) {
  const params = useParams();
  const word = (wordProp ?? safeDecode(params.word ?? '')).trim();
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
    if (word && (initial?.libre || initial?.google)) {
      addRecentWord(word);
    }
  }, [word, initial]);

  const {
    primaryText,
    primaryBadge,
    secondary,
    alternatives,
    detectedLanguage,
    sourceSpeechLang,
    translations,
    mainProviderFailed,
  } = deriveWordTranslations(state, effectiveSettings, extras);

  const sourceLabel =
    effectiveSettings.sourceLang === 'auto'
      ? detectedLanguage
        ? `Detected ${languageName(languages, detectedLanguage)}`
        : 'Auto-detect'
      : languageName(languages, effectiveSettings.sourceLang);
  const targetLabel = languageName(languages, effectiveSettings.targetLang);

  const refresh = () => setAttempt((value) => value + 1);

  const { addStates, addTranslation, addCustom } = useAddNote({ word, settings: effectiveSettings, notify });

  return (
    <section className="word-page">
      <WordHeader
        word={word}
        sourceLabel={sourceLabel}
        targetLabel={targetLabel}
        loading={state.loading}
        speakLang={sourceSpeechLang}
        voiceName={effectiveSettings.sourceVoice}
        rate={effectiveSettings.speechRate}
        pitch={effectiveSettings.speechPitch}
        volume={effectiveSettings.speechVolume}
        onRefresh={refresh}
      />

      {state.loading && <LoadingCards />}

      {!state.loading && state.error && (
        <TranslationError word={word} error={state.error} onRetry={refresh} />
      )}

      {!state.loading && primaryText && (
        <>
          {mainProviderFailed && (
            <div className="service-warning" role="status">
              <strong>Heads up.</strong> The selected main provider is unavailable; showing the other
              translation.
            </div>
          )}

          <TranslationGrid
            mainText={primaryText}
            mainBadge={primaryBadge}
            secondary={secondary}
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
      )}
    </section>
  );
}
