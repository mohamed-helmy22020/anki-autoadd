import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SearchIcon } from '../ui/icons/index.js';

export function LookupForm() {
  const [value, setValue] = useState('');
  const navigate = useNavigate();

  const submit = (event) => {
    event.preventDefault();
    const word = value.trim();
    if (!word) return;
    navigate(`/word/${encodeURIComponent(word)}`);
  };

  return (
    <form className="lookup-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="word-input">
        Word to translate
      </label>
      <div className="lookup-field">
        <SearchIcon className="lookup-icon" />
        <input
          id="word-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Type a word, e.g. serendipity"
          autoComplete="off"
          autoFocus
          dir="auto"
        />
      </div>
      <button type="submit" className="button button-primary" disabled={!value.trim()}>
        Translate
      </button>
    </form>
  );
}
