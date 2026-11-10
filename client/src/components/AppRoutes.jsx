'use client';

import { Route, Routes } from 'react-router-dom';
import { HomePage } from './home/HomePage.jsx';
import { NotFound } from './NotFound.jsx';
import { WordPage } from './word/WordPage.jsx';

export function AppRoutes({ health, settings, languages, notify }) {
  return (
    <Routes>
      <Route path="/" element={<HomePage health={health} />} />
      <Route
        path="/word/:word"
        element={<WordPage settings={settings} languages={languages} notify={notify} />}
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
