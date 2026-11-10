'use client';

import { useApp } from '../../../context/AppContext.jsx';
import { WordPage } from '../../../components/word/WordPage.jsx';

export default function WordClient({ word, source, target, alternatives, initial }) {
  const { settings, languages, notify } = useApp();
  return (
    <WordPage
      settings={settings}
      languages={languages}
      notify={notify}
      word={word}
      sourceLang={source}
      targetLang={target}
      alternatives={alternatives}
      initial={initial}
    />
  );
}
