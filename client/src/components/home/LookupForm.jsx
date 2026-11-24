'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '../../context/AppContext.jsx';
import { lookupHref } from '../../lib/lookupHref.js';
import { storeRecentSource, storeRecentTarget } from 'shared/settings';
import { LookupForm as SharedLookupForm } from 'shared/components';

export function LookupForm({ source, target, onPairChange }) {
  const [value, setValue] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const router = useRouter();
  const { settings } = useApp();

  useEffect(() => {
    const reset = () => setIsTranslating(false);
    reset();
    window.addEventListener('pageshow', reset);
    return () => window.removeEventListener('pageshow', reset);
  }, []);

  const submit = (event) => {
    event.preventDefault();
    const word = value.trim();
    if (!word || isTranslating) return;
    setIsTranslating(true);
    storeRecentSource(source);
    storeRecentTarget(target);
    router.push(lookupHref(word, {
      source,
      target,
      alternatives: settings.alternativesCount,
    }));
  };

  return (
    <SharedLookupForm
      source={source}
      target={target}
      value={value}
      onChange={(v) => { setValue(v); setIsTranslating(false); }}
      onPairChange={onPairChange}
      onSubmit={submit}
      isTranslating={isTranslating}
      autoFocus
    />
  );
}
