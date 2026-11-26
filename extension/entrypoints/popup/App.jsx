import { useEffect } from 'react';
import { applyTheme } from 'shared/theme';
import { getExtensionTheme } from '../../lib/theme.js';
import { LookupView } from '../../components/index.js';
import { SentenceLinkToggle } from './SentenceLinkToggle.jsx';

export function App() {
  useEffect(() => { getExtensionTheme().then(applyTheme).catch(() => {}); }, []);
  return <LookupView beforeForm={<SentenceLinkToggle />} />;
}
