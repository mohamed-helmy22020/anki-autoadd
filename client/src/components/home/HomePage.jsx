'use client';

import { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { loadRecentWords } from '../../storage/recent.js';
import { Hero } from './Hero.jsx';
import { Steps } from './Steps.jsx';

export function HomePage({ health }) {
  const { settings } = useApp();
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    setRecent(loadRecentWords(settings.sourceLang, settings.targetLang));
  }, [settings.sourceLang, settings.targetLang]);

  return (
    <>
      <Hero health={health} recent={recent} />
      <Steps />
    </>
  );
}
