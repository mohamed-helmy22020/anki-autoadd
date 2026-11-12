'use client';

import { useState } from 'react';
import { WordBody } from '../word/WordBody.jsx';

export function SentenceBody({ sentence, source, target, alternatives }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const words = sentence
    .replace(/[^\p{L}\p{N}'\s]/gu, ' ')
    .split(/\s+/)
    .map((word) => word.replace(/^'+|'+$/g, ''))
    .filter(Boolean);
  const selected = selectedIndex === null ? null : words[selectedIndex];

  const toggle = (index) => {
    setSelectedIndex((current) => (current === index ? null : index));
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
        sourceLang={source}
        targetLang={target}
        alternatives={alternatives}
        routeBase="sentence"
      />
    </>
  );
}
