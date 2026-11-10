'use client';

import { useApp } from '../../../context/AppContext.jsx';
import { WordPage } from '../../../components/word/WordPage.jsx';

export default function WordClient() {
  const { settings, languages, notify } = useApp();
  return <WordPage settings={settings} languages={languages} notify={notify} />;
}
