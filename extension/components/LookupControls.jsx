import { LanguageSelects } from './index.js';

export function LookupControls({ text, setText, source, setSource, target, setTarget, alternatives, setAlternatives, recent, manual, setManual, onSaveManual, runLookup }) {
  return (
    <>
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
      <LanguageSelects source={source} target={target} onSource={setSource} onTarget={setTarget} />
      <label>
        Alternatives
        <input type="number" min="0" max="5" value={alternatives} onChange={(e) => setAlternatives(Number(e.target.value))} />
      </label>
      <button onClick={() => runLookup()}>Translate</button>
      <div>
        {recent.map((word) => (
          <button key={word} onClick={() => { setText(word); runLookup(word); }}>
            {word}
          </button>
        ))}
      </div>
      <input value={manual} onChange={(e) => setManual(e.target.value)} placeholder="Add custom translation" />
      <button onClick={onSaveManual}>Save</button>
    </>
  );
}
