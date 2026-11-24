'use client';

export function SentenceWords({ words, selectedWord, onSelect }) {
  if (words.length < 2) return null;
  return (
    <div className="sentence-words" role="group" aria-label="Sentence words">
      {words.map((word, index) => (
        <button
          key={`${word}-${index}`}
          type="button"
          className={`sentence-word${selectedWord === word ? ' is-selected' : ''}`}
          onClick={() => onSelect(word)}
          dir="auto"
        >{word}</button>
      ))}
    </div>
  );
}
