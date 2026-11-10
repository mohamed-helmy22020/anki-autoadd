'use client';

import { useEffect, useState } from 'react';
import { loadRecentWords } from '../../storage/recent.js';
import { Hero } from './Hero.jsx';
import { Steps } from './Steps.jsx';

export function HomePage({ health }) {
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    setRecent(loadRecentWords());
  }, []);

  return (
    <>
      <Hero health={health} recent={recent} />
      <Steps />
    </>
  );
}
