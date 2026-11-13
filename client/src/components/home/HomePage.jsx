'use client';

import { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { loadRecentWords, RECENT_CLEARED_EVENT } from '../../storage/recent.js';
import { DEFAULT_SOURCE, DEFAULT_TARGET } from '../../settings/languages.js';
import { loadRecentTarget, storeRecentTarget } from '../../settings/recentTarget.js';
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

  useEffect(() => {
    const hide = () => setRecent([]);
    window.addEventListener(RECENT_CLEARED_EVENT, hide);
    return () => window.removeEventListener(RECENT_CLEARED_EVENT, hide);
  }, []);

  const changePair = (next) => {
    setPair(next);
    if (next.target !== pair.target) storeRecentTarget(next.target);
    setRecent(loadRecentWords(next.source, next.target));
  };

  return (
    <>
      <Hero
        health={health}
        recent={recent}
        source={pair.source}
        target={pair.target}
        onPairChange={changePair}
      />
      <Steps />
    </>
  );
}
