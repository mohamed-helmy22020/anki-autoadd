import { Suspense } from 'react';
import WordClient from './WordClient.jsx';
import { fetchTranslations } from '../../../lib/fetchTranslations.js';
import { safeDecode } from '../../../utils/safeDecode.js';

async function WordData({ params, searchParams }) {
  const resolvedParams = await params;
  const resolvedSearch = await searchParams;
  const word = safeDecode(resolvedParams.word ?? '').trim();
  const source = resolvedSearch?.source || 'en';
  const target = resolvedSearch?.target || 'ar';
  const alternatives = Number(resolvedSearch?.alternatives) || 3;

  const initial = await fetchTranslations({ word, source, target, alternatives });

  return (
    <WordClient
      word={word}
      source={source}
      target={target}
      alternatives={alternatives}
      initial={initial}
    />
  );
}

export default function WordRoute(props) {
  return (
    <Suspense fallback={<p className="word-page">Loading…</p>}>
      <WordData params={props.params} searchParams={props.searchParams} />
    </Suspense>
  );
}
