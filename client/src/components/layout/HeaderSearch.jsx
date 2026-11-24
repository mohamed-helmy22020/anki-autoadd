'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useApp } from '../../context/AppContext.jsx';
import { lookupHref } from '../../lib/lookupHref.js';
import { resolvePair } from '../../lib/resolvePair.js';
import { sentenceFromPath } from '../../lib/sentenceFromPath.js';
import { loadRecentSource, RECENT_SOURCE_EVENT } from '../../settings/recentSource.js';
import {
  loadRecentTarget,
  RECENT_TARGET_EVENT,
  storeRecentTarget,
} from '../../settings/recentTarget.js';
import { SearchIcon } from '../ui/icons/index.js';

const shortCode = (code) => (code === 'auto' ? 'Auto' : code.toUpperCase());

export function HeaderSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { settings } = useApp();
  const [value, setValue] = useState(() => sentenceFromPath(pathname));
  const [recent, setRecent] = useState({ source: null, target: null });

  useEffect(() => {
    setValue(sentenceFromPath(pathname));
  }, [pathname]);

  useEffect(() => {
    const refresh = () => {
      setRecent({ source: loadRecentSource(), target: loadRecentTarget() });
    };
    refresh();
    window.addEventListener(RECENT_SOURCE_EVENT, refresh);
    window.addEventListener(RECENT_TARGET_EVENT, refresh);
    return () => {
      window.removeEventListener(RECENT_SOURCE_EVENT, refresh);
      window.removeEventListener(RECENT_TARGET_EVENT, refresh);
    };
  }, []);

  const { source, target } = resolvePair({
    source: searchParams.get('source'),
    target: searchParams.get('target'),
    recentSource: recent.source,
    recentTarget: recent.target,
    settingsTarget: settings.targetLang,
  });

  const submit = (event) => {
    event.preventDefault();
    const word = value.trim();
    if (!word) return;
    storeRecentTarget(target);
    router.push(lookupHref(word, { source, target, alternatives: settings.alternativesCount }));
  };

  return (
    <form className="header-search" onSubmit={submit} role="search">
      <div className="header-search-field">
        <SearchIcon className="lookup-icon" />
        <label className="sr-only" htmlFor="header-search-input">
          Search a word
        </label>
        <input
          id="header-search-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Search a word…"
          autoComplete="off"
          dir="auto"
        />
      </div>
      <span className="header-search-pair" title={`From ${source} to ${target}`}>
        {shortCode(source)} → {shortCode(target)}
      </span>
    </form>
  );
}
