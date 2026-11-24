'use client';

import { AiSettings as SharedAiSettings } from 'shared/components';
import { useAiModels } from '../../hooks/useAiModels.js';

export function AiSettings({ draft, onChange }) {
  return <SharedAiSettings draft={draft} onChange={onChange} {...useAiModels(draft)} />;
}
