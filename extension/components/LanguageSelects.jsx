import { SOURCE_LANGUAGES, TARGET_LANGUAGES } from 'shared/settings';

export function LanguageSelects({ source, target, onSource, onTarget }) {
  return (
    <>
      <label>
        Source
        <select value={source} onChange={(e) => onSource(e.target.value)}>
          {SOURCE_LANGUAGES.map((language) => (
            <option key={language.code} value={language.code}>
              {language.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Target
        <select value={target} onChange={(e) => onTarget(e.target.value)}>
          {TARGET_LANGUAGES.map((language) => (
            <option key={language.code} value={language.code}>
              {language.name}
            </option>
          ))}
        </select>
      </label>
    </>
  );
}
