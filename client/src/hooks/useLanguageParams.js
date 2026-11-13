'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '../context/AppContext.jsx';
import {
  DEFAULT_SOURCE,
  DEFAULT_TARGET,
  isSourceLanguage,
  isTargetLanguage,
} from '../settings/languages.js';
import { loadRecentTarget } from '../settings/recentTarget.js';

function fallbackTarget(settings) {
  if (isTargetLanguage(settings?.targetLang)) return settings.targetLang;
  return DEFAULT_TARGET;
}

/**
 * Resolve the source/target language pair from the URL, falling back to
 * "auto"/recent target, and keep the URL in sync with the resolved values.
 */
export function useLanguageParams({ sentence, source, target, base = 'sentence' }) {
  const router = useRouter();
  const { settings } = useApp();

  const resolvedSource = isSourceLanguage(source) ? source : DEFAULT_SOURCE;
  const resolvedTarget = isTargetLanguage(target) ? target : fallbackTarget(settings);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const recent = isTargetLanguage(target) ? null : loadRecentTarget();
    const wantedSource = resolvedSource;
    const wantedTarget = isTargetLanguage(recent) ? recent : resolvedTarget;

    let changed = false;
    if (params.get('source') !== wantedSource) {
      params.set('source', wantedSource);
      changed = true;
    }
    if (params.get('target') !== wantedTarget) {
      params.set('target', wantedTarget);
      changed = true;
    }
    if (changed) {
      router.replace(`/${base}/${encodeURIComponent(sentence)}?${params}`);
    }
  }, [source, target, resolvedSource, resolvedTarget, sentence, base, router]);

  return { source: resolvedSource, target: resolvedTarget };
}
