'use client';

import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { useApp } from '../../context/AppContext.jsx';
import { useLanguageParams } from '../../hooks/useLanguageParams.js';
import { safeDecode } from '../../utils/safeDecode.js';
import { SOURCE_LANGUAGES, TARGET_LANGUAGES } from '../../settings/languages.js';
import { storeRecentTarget } from '../../settings/recentTarget.js';
import { WordHeader } from '../word/WordHeader.jsx';

export function SentenceHeaderClient() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const { settings } = useApp();

  const sentence = safeDecode(params.sentence ?? '').trim();
  const { source, target } = useLanguageParams({
    sentence,
    source: searchParams.get('source'),
    target: searchParams.get('target'),
  });

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams.toString());
    next.set(key, value);
    if (key === 'target') storeRecentTarget(value);
    router.replace(`/sentence/${encodeURIComponent(sentence)}?${next}`);
  };

  return (
    <WordHeader
      word={sentence}
      sourceLang={source}
      targetLang={target}
      sourceOptions={SOURCE_LANGUAGES}
      targetOptions={TARGET_LANGUAGES}
      onSourceChange={(value) => updateParam('source', value)}
      onTargetChange={(value) => updateParam('target', value)}
      loading={false}
      speakLang={source === 'auto' ? 'en' : source}
      voiceName={settings.sourceVoice}
      rate={settings.speechRate}
      pitch={settings.speechPitch}
      volume={settings.speechVolume}
      onRefresh={() => router.refresh()}
    />
  );
}
