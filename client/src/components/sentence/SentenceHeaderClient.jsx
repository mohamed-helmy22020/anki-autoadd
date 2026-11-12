'use client';

import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { useApp } from '../../context/AppContext.jsx';
import { languageName } from '../../utils/languageName.js';
import { safeDecode } from '../../utils/safeDecode.js';
import { WordHeader } from '../word/WordHeader.jsx';

export function SentenceHeaderClient() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const { settings, languages } = useApp();

  const sentence = safeDecode(params.sentence ?? '').trim();
  const sourceLang = searchParams.get('source') || settings.sourceLang || 'en';
  const targetLang = searchParams.get('target') || settings.targetLang || 'ar';

  const sourceLabel =
    sourceLang === 'auto'
      ? 'Auto-detect'
      : languageName(languages, sourceLang);
  const targetLabel = languageName(languages, targetLang);

  return (
    <WordHeader
      word={sentence}
      sourceLabel={sourceLabel}
      targetLabel={targetLabel}
      loading={false}
      speakLang={sourceLang}
      voiceName={settings.sourceVoice}
      rate={settings.speechRate}
      pitch={settings.speechPitch}
      volume={settings.speechVolume}
      onRefresh={() => router.refresh()}
    />
  );
}
