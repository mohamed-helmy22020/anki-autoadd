import { LANGUAGES } from 'shared/settings';

export function ProviderSettings({ draft, update }) {
  return (
    <>
      <label>
        Source language
        <select value={draft.sourceLang} onChange={(e) => update({ sourceLang: e.target.value })}>
          {LANGUAGES.map((language) => (
            <option key={language.code} value={language.code}>{language.name}</option>
          ))}
        </select>
      </label>

      <label>
        Target language
        <select value={draft.targetLang} onChange={(e) => update({ targetLang: e.target.value })}>
          {LANGUAGES.map((language) => (
            <option key={language.code} value={language.code}>{language.name}</option>
          ))}
        </select>
      </label>

      <label><input type="checkbox" checked={draft.providers.libre} onChange={(e) => update({ providers: { ...draft.providers, libre: e.target.checked } })} /> LibreTranslate</label>
      <label><input type="checkbox" checked={draft.providers.google} onChange={(e) => update({ providers: { ...draft.providers, google: e.target.checked } })} /> Google</label>
      <label><input type="checkbox" checked={draft.providers.bing} onChange={(e) => update({ providers: { ...draft.providers, bing: e.target.checked } })} /> Bing</label>
      <label><input type="checkbox" checked={draft.providers.ai} onChange={(e) => update({ providers: { ...draft.providers, ai: e.target.checked } })} /> AI</label>

      <label>
        Main provider
        <select value={draft.mainTranslationProvider} onChange={(e) => update({ mainTranslationProvider: e.target.value })}>
          <option value="libre">libre</option>
          <option value="google">google</option>
          <option value="bing">bing</option>
          <option value="ai">ai</option>
        </select>
      </label>

      <label>
        Alternatives
        <input type="number" min="0" max="5" value={draft.alternativesCount} onChange={(e) => update({ alternativesCount: Number(e.target.value) })} />
      </label>
    </>
  );
}
