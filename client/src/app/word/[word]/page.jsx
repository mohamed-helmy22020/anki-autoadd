import { Suspense } from 'react';
import { WordHeaderClient } from '../../../components/word/WordHeaderClient.jsx';
import { WordBody } from '../../../components/word/WordBody.jsx';
import { fetchTranslations } from '../../../lib/fetchTranslations.js';
import { safeDecode } from '../../../utils/safeDecode.js';
import { LoadingCards } from '../../../components/word/LoadingCards.jsx';

async function WordBodyData({ word, source, target, alternatives }) {
  const initial = await fetchTranslations({ word, source, target, alternatives });
  return (
    <WordBody
      word={word}
      sourceLang={source}
      targetLang={target}
      alternatives={alternatives}
      initial={initial}
    />
  );
}

async function Resolved({ params, searchParams }) {
  const resolvedParams = await params;
  const resolvedSearch = await searchParams;
  const word = safeDecode(resolvedParams.word ?? '').trim();
  const source = resolvedSearch?.source || 'en';
  const target = resolvedSearch?.target || 'ar';
  const alternatives = Number(resolvedSearch?.alternatives) || 3;

  return (
    <Suspense fallback={<LoadingCards />}>
      <WordBodyData word={word} source={source} target={target} alternatives={alternatives} />
    </Suspense>
  );
}

export default function WordRoute(props) {
  return (
    <>
      <Suspense fallback={<div className="word-page" />}>
        <WordHeaderClient />
      </Suspense>
      <Suspense fallback={<LoadingCards />}>
        <Resolved params={props.params} searchParams={props.searchParams} />
      </Suspense>
    </>
  );
}
