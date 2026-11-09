import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAddNote } from '../../hooks/useAddNote.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { languageName } from '../../utils/languageName.js';
import { safeDecode } from '../../utils/safeDecode.js';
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

  const state = useTranslation({
    word,
    sourceLang: settings.sourceLang,
    targetLang: settings.targetLang,
    attempt,
  });
  const { addStates, addTranslation } = useAddNote({ word, settings, notify });

  useEffect(() => {
    setExtras([]);
  }, [word]);

  const translations = useMemo(
    () => (state.data ? [state.data.translatedText, ...state.data.alternatives] : []),
    [state.data],
  );

  const detectedLanguage = state.data?.detectedLanguage?.language;
  const sourceSpeechLang =
    settings.sourceLang === 'auto' ? detectedLanguage ?? null : settings.sourceLang;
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

      {!state.loading && state.data && (
        <>
          <TranslationGrid
            data={state.data}
            extras={extras}
            addStates={addStates}
            lang={settings.targetLang}
            voiceName={settings.targetVoice}
            rate={settings.speechRate}
            pitch={settings.speechPitch}
            volume={settings.speechVolume}
            onAdd={addTranslation}
          />

          <ManualTranslation
            key={word}
            existing={translations}
            onAdd={(text) => setExtras((current) => [...current, text])}
          />

          <WordFooter settings={settings} />
        </>
      )}
    </section>
  );
}
