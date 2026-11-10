'use client';

import { useEffect, useState } from 'react';
import { api } from '../api/index.js';

const EMPTY_STATE = { loading: false, error: null };

export function useNoteTypeFields(noteType, enabled = true) {
  const [fields, setFields] = useState([]);
  const [state, setState] = useState(EMPTY_STATE);

  useEffect(() => {
    if (!enabled) return undefined;

    const name = noteType.trim();
    if (!name) {
      setFields([]);
      setState(EMPTY_STATE);
      return undefined;
    }

    let cancelled = false;
    setState({ loading: true, error: null });

    const timer = setTimeout(() => {
      api
        .getNoteTypeFields(name)
        .then((result) => {
          if (cancelled) return;
          setFields(result.fields);
          setState(EMPTY_STATE);
        })
        .catch((error) => {
          if (cancelled) return;
          setFields([]);
          setState({ loading: false, error: error.message });
        });
    }, 250);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [noteType, enabled]);

  return { fields, state };
}
