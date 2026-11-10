'use client';

import { useRouter } from 'next/navigation';
import { useApp } from '../../context/AppContext.jsx';
import { languageName } from '../../utils/languageName.js';
import { WordHeader } from './WordHeader.jsx';

export function WordHeaderClient({ word, sourceLang, targetLang, loading = false }) {
  const router = useRouter();
  const { settings, languages } = useApp();

  const sourceLabel =
    sourceLang === 'auto'
      ? 'Auto-detect'
      : languageName(languages, sourceLang);
  const targetLabel = languageName(languages, targetLang);

  return (
    <WordHeader
      word={word}
      sourceLabel={sourceLabel}
      targetLabel={targetLabel}
      loading={loading}
      speakLang={sourceLang}
      voiceName={settings.sourceVoice}
      rate={settings.speechRate}
      pitch={settings.speechPitch}
      volume={settings.speechVolume}
      onRefresh={() => router.refresh()}
    />
  );
}
