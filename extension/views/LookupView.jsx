import { useEffect, useState } from 'react';
import { deriveWordTranslations } from 'shared/utils';
import {
  EditNoteDialog,
  GearIcon,
  HealthIndicator,
  LookupForm,
  ManualTranslation,
  PendingDialog,
  SavedDialog,
  SentenceWords,
  SpeakButton,
  Toast,
  TranslationGrid,
} from 'shared/components';
import { useToast } from 'shared/hooks';
import { splitSelectionWords } from '../lib/selectionWords.js';
import { normalizeAddStates } from '../lib/normalizeAddStates.js';
import { useLookupActions } from '../hooks/useLookupActions.js';

export function LookupView({ initialText = '', compact = false, beforeForm = null }) {
  const { toast, notify } = useToast();
  const actions = useLookupActions(initialText, notify);
  const derived = deriveWordTranslations(actions.state, actions.settings, actions.extras);
  const [baseText, setBaseText] = useState(initialText);
  const [selectedWord, setSelectedWord] = useState(null);
  useEffect(() => { setBaseText(initialText); setSelectedWord(null); }, [initialText]);
  const words = splitSelectionWords(baseText);
  const hasResults = Boolean(actions.text?.trim()) && Object.keys(actions.state.providers || {}).length > 0;

  function selectWord(word) {
    const next = selectedWord === word ? null : word;
    setSelectedWord(next);
    const targetText = next ?? baseText;
    actions.setText(targetText);
    actions.runLookup(targetText);
  }

  function changeText(value) {
    setBaseText(value);
    setSelectedWord(null);
    actions.setText(value);
  }

  return (
    <main className="app">
      {!compact && (
        <header className="app-header">
          <div className="app-header-inner">
            <div className="brand"><span className="brand-mark">A</span><span className="brand-text">Anki Autoadd</span></div>
            <div className="header-right">
              <HealthIndicator health={actions.health} />
              <button className="button button-ghost settings-button" aria-label="Settings" title="Settings" onClick={() => chrome.runtime.sendMessage({ type: 'open-options' })}>
                <GearIcon className="icon" />
              </button>
              {actions.pending.pending.length > 0 && <button className="pending-badge" onClick={() => actions.setPendingOpen(true)}>Pending ({actions.pending.pending.length})</button>}
              {actions.saved.saved.length > 0 && <button className="saved-badge" onClick={() => actions.setSavedOpen(true)}>Saved ({actions.saved.saved.length})</button>}
            </div>
          </div>
        </header>
      )}

      <div className="shell">
        <div className="word-page">
          {beforeForm}
          <LookupForm
            source={actions.source}
            target={actions.target}
            value={actions.text}
            onChange={changeText}
            onPairChange={({ source, target }) => { actions.setSource(source); actions.setTarget(target); }}
            onSubmit={(event) => { event.preventDefault(); actions.runLookup(); }}
            isTranslating={actions.translating}
          />
          <header className="word-header">
            <div><h1 className="word-title" dir="auto">{actions.text || 'Anki Autoadd'}</h1></div>
            <div className="word-header-actions">
              {actions.text ? <SpeakButton text={actions.text} lang={actions.target} voiceName={actions.settings.targetVoice} rate={actions.settings.speechRate} pitch={actions.settings.speechPitch} volume={actions.settings.speechVolume} /> : null}
              <button className="button button-ghost" onClick={() => actions.runLookup()}>Refresh</button>
            </div>
          </header>

          <SentenceWords words={words} selectedWord={selectedWord} onSelect={selectWord} />

          {actions.state.error ? (
            <div className="error-panel">
              <p>{actions.state.error}</p>
              <button className="button button-primary" onClick={() => actions.runLookup()}>Try again</button>
            </div>
          ) : !hasResults ? (
            <p className="section-hint">Type a word or select text to see translations.</p>
          ) : (
            <TranslationGrid
              providers={derived.providers}
              alternatives={derived.alternatives}
              extras={actions.extras}
              addStates={normalizeAddStates(actions.anki.addStates)}
              lang={actions.target}
              voiceName={actions.settings.targetVoice}
              rate={actions.settings.speechRate}
              pitch={actions.settings.speechPitch}
              volume={actions.settings.speechVolume}
              onAdd={actions.anki.addTranslation}
              onEdit={(text) => actions.setEditing({ front: actions.text, back: text, key: text })}
              onSave={actions.handleSave}
              manualTranslation={<ManualTranslation key={actions.text} existing={derived.translations} onAdd={(text) => actions.saveManual(text)} />}
            />
          )}

          <EditNoteDialog open={Boolean(actions.editing)} onClose={() => actions.setEditing(null)} initialFront={actions.editing?.front} initialBack={actions.editing?.back} onSubmit={(front, back) => actions.anki.addCustom(front, back, actions.editing?.key ?? back)} />
          <PendingDialog open={actions.pendingOpen} onClose={() => actions.setPendingOpen(false)} pending={actions.pending.pending} onRemove={actions.pending.remove} onUpdate={actions.pending.update} onRetry={(id) => actions.pending.retryOne(id)} />
          <SavedDialog open={actions.savedOpen} onClose={() => actions.setSavedOpen(false)} saved={actions.saved.saved} onRemove={actions.saved.remove} onUpdate={actions.saved.update} onAddOne={actions.saved.addOne} onAddAndDelete={actions.saved.addOneAndDelete} onAddAll={actions.saved.addAll} onClearAll={actions.saved.clearAll} />
        </div>
      </div>
      <Toast toast={toast} />
    </main>
  );
}
