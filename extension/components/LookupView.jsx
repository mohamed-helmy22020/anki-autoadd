import { deriveWordTranslations } from 'shared/utils';
import { HealthIndicator } from './index.js';
import { ProviderResults } from './ProviderResults.jsx';
import { LookupControls } from './LookupControls.jsx';
import { QueueDialogs } from './QueueDialogs.jsx';
import { splitSelectionWords } from '../lib/selectionWords.js';
import { useLookupActions } from '../hooks/useLookupActions.js';

export function LookupView({ initialText = '' }) {
  const actions = useLookupActions(initialText);
  const derived = deriveWordTranslations(actions.state, actions.settings, actions.extras);

  return (
    <main>
      <h1>Anki Autoadd</h1>
      <HealthIndicator health={actions.health} />
      <button onClick={() => chrome.runtime.sendMessage({ type: 'open-options' })}>Settings</button>
      <button onClick={() => actions.setPendingOpen(true)}>Pending ({actions.pending.pending.length})</button>
      <button onClick={() => actions.setSavedOpen(true)}>Saved ({actions.saved.saved.length})</button>

      <LookupControls
        text={actions.text}
        setText={actions.setText}
        source={actions.source}
        setSource={actions.setSource}
        target={actions.target}
        setTarget={actions.setTarget}
        alternatives={actions.alternatives}
        setAlternatives={actions.setAlternatives}
        recent={actions.lookup.recent}
        manual={actions.manual}
        setManual={actions.setManual}
        onSaveManual={() => actions.saveManual(actions.manual)}
        runLookup={actions.runLookup}
      />

      <ProviderResults
        providers={derived.providers}
        word={actions.text}
        addStates={actions.anki.addStates}
        onAdd={(value) => actions.anki.addTranslation(value)}
        onEdit={(value) => actions.setEditing({ front: actions.text, back: value, key: value })}
        onSave={actions.handleSave}
      />

      {splitSelectionWords(initialText).length > 1 && (
        <div>
          {splitSelectionWords(initialText).map((word) => (
            <button key={word} onClick={() => { actions.setText(word); actions.runLookup(word); }}>
              {word}
            </button>
          ))}
        </div>
      )}

      <QueueDialogs
        editing={actions.editing}
        setEditing={actions.setEditing}
        pending={actions.pending}
        pendingOpen={actions.pendingOpen}
        setPendingOpen={actions.setPendingOpen}
        saved={actions.saved}
        savedOpen={actions.savedOpen}
        setSavedOpen={actions.setSavedOpen}
        anki={actions.anki}
        handleSave={actions.handleSave}
      />
    </main>
  );
}
