'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguageParams } from '../../hooks/useLanguageParams.js';
import { WordBody } from '../word/WordBody.jsx';

export function SentenceBody({ sentence, source, target, alternatives, selectedWord: selectedWordProp }) {
  const router = useRouter();
  const { source: resolvedSource, target: resolvedTarget } = useLanguageParams({
    sentence,
    source,
    target,
  });
  const [selectedIndex, setSelectedIndex] = useState(null);
  const words = sentence
    .replace(/[^\p{L}\p{N}'\s]/gu, ' ')
    .split(/\s+/)
    .map((word) => word.replace(/^'+|'+$/g, ''))
    .filter(Boolean);

  // Auto-select the word requested via the URL.
  useEffect(() => {
    if (!selectedWordProp) {
      setSelectedIndex(null);
      return;
    }
    const index = words.indexOf(selectedWordProp);
    if (index >= 0) setSelectedIndex(index);
  }, [selectedWordProp]);

  const selected = selectedIndex === null ? null : words[selectedIndex];

  const toggle = (index) => {
    const next = selectedIndex === index ? null : index;
    setSelectedIndex(next);

    const params = new URLSearchParams();
    params.set('source', resolvedSource);
    params.set('target', resolvedTarget);
    params.set('alternatives', String(alternatives));
    if (next !== null) params.set('selectedWord', words[next]);
    router.replace(`/sentence/${encodeURIComponent(sentence)}?${params}`);
  };

  return (
    <>
      {words.length > 1 && (
        <div className="sentence-words" role="group" aria-label="Sentence words">
          {words.map((word, index) => (
            <button
              key={`${word}-${index}`}
              type="button"
              className={`sentence-word${selectedIndex === index ? ' is-selected' : ''}`}
              onClick={() => toggle(index)}
              dir="auto"
            >
              {word}
            </button>
          ))}
        </div>
      )}

      <WordBody
        word={selected ?? sentence}
        routeWord={sentence}
        sourceLang={resolvedSource}
        targetLang={resolvedTarget}
        alternatives={alternatives}
        selectedWord={selected}
        routeBase="sentence"
      />
    </>
  );
}
