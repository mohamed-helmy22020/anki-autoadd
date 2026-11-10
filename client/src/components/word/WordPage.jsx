'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useAddNote } from '../../hooks/useAddNote.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { languageName } from '../../utils/languageName.js';
import { safeDecode } from '../../utils/safeDecode.js';
import { deriveWordTranslations } from '../../utils/deriveTranslations.js';
import { EditNoteDialog } from './EditNoteDialog.jsx';
import { LoadingCards } from './LoadingCards.jsx';
import { ManualTranslation } from './ManualTranslation.jsx';
import { TranslationError } from './TranslationError.jsx';
import { TranslationGrid } from './TranslationGrid.jsx';
import { WordFooter } from './WordFooter.jsx';
import { WordHeader } from './WordHeader.jsx';

export function WordPage({ settings, languages, notify }) {
  const params = useParams();
  const word = safeDecode(params.word ?? '').trim();
  const [attempt, setAttempt] = useState(0);
  const [extras, setExtras] = useState([]);
  const [editTarget, setEditTarget] = useState(null);

  const state = useTranslation({
    word,
    sourceLang: settings.sourceLang,
    targetLang: settings.targetLang,
    alternatives: settings.alternativesCount,
    mainProvider: settings.mainTranslationProvider,
    attempt,
  });
  const { addStates, addTranslation, addCustom } = useAddNote({ word, settings, notify });

  useEffect(() => {
    setExtras([]);
  }, [word]);

  const {
    primaryText,
    primaryBadge,
    secondary,
    alternatives,
    detectedLanguage,
    sourceSpeechLang,
    translations,
    mainProviderFailed,
  } = deriveWordTranslations(state, settings, extras);

  const sourceLabel =
    settings.sourceLang === 'auto'
      ? detectedLanguage
        ? `Detected ${languageName(languages, detectedLanguage)}`
        : 'Auto-detect'
      : languageName(languages, settings.sourceLang);
  const targetLabel = languageName(languages, settings.targetLang);

  const refresh = () => setAttempt((value) => value + 1);

  return (
    <section className="word-page">
      <WordHeader
        word={word}
        sourceLabel={sourceLabel}
        targetLabel={targetLabel}
        loading={state.loading}
        speakLang={sourceSpeechLang}
        voiceName={settings.sourceVoice}
        rate={settings.speechRate}
        pitch={settings.speechPitch}
        volume={settings.speechVolume}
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
            lang={settings.targetLang}
            voiceName={settings.targetVoice}
            rate={settings.speechRate}
            pitch={settings.speechPitch}
            volume={settings.speechVolume}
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

          <WordFooter settings={settings} />
        </>
      )}
    </section>
  );
}
