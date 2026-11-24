'use client';

import { SpeechSettings as SharedSpeechSettings } from 'shared/components';
import { useVoices } from '../../hooks/useVoices.js';

export function SpeechSettings({ draft, onChange }) {
  return <SharedSpeechSettings draft={draft} onChange={onChange} voices={useVoices()} />;
}
