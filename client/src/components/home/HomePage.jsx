'use client';

import { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { loadRecentWords } from '../../storage/recent.js';
import { DEFAULT_SOURCE, DEFAULT_TARGET } from '../../settings/languages.js';
import { loadRecentTarget } from '../../settings/recentTarget.js';
import { Hero } from './Hero.jsx';
import { Steps } from './Steps.jsx';

export function HomePage({ health }) {
  const { settings } = useApp();
  const [recent, setRecent] = useState([]);
  const [pair, setPair] = useState({
    source: DEFAULT_SOURCE,
    target: settings.targetLang || DEFAULT_TARGET,
  });

  useEffect(() => {
    const target = loadRecentTarget() || settings.targetLang || DEFAULT_TARGET;
    setPair({ source: DEFAULT_SOURCE, target });
    setRecent(loadRecentWords(DEFAULT_SOURCE, target));
  }, [settings.targetLang]);

  return (
    <>
      <Hero health={health} recent={recent} source={pair.source} target={pair.target} />
      <Steps />
    </>
  );
}
