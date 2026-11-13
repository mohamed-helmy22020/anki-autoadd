import { Suspense } from 'react';
import { SentenceHeaderClient } from '../../../components/sentence/SentenceHeaderClient.jsx';
import { SentenceBody } from '../../../components/sentence/SentenceBody.jsx';
import { safeDecode } from '../../../utils/safeDecode.js';
import { LoadingCards } from '../../../components/word/LoadingCards.jsx';

async function Resolved({ params, searchParams }) {
  const resolvedParams = await params;
  const resolvedSearch = await searchParams;
  const sentence = safeDecode(resolvedParams.sentence ?? '').trim();
  const source = resolvedSearch?.source || 'en';
  const target = resolvedSearch?.target || 'ar';
  const alternatives = Number(resolvedSearch?.alternatives) || 3;
  const selectedWord = resolvedSearch?.selectedWord || undefined;

  return (
    <SentenceBody
      sentence={sentence}
      source={source}
      target={target}
      alternatives={alternatives}
      selectedWord={selectedWord}
    />
  );
}

export default function SentenceRoute(props) {
  return (
    <>
      <Suspense fallback={<div className="word-page" />}>
        <SentenceHeaderClient />
      </Suspense>
      <Suspense fallback={<LoadingCards />}>
        <Resolved params={props.params} searchParams={props.searchParams} />
      </Suspense>
    </>
  );
}
