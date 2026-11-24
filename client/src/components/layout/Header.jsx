'use client';

import Link from 'next/link';
import { Suspense } from 'react';
import { BookIcon, GearIcon } from '../ui/icons/index.js';
import { Brand } from './Brand.jsx';
import { HeaderSearch } from './HeaderSearch.jsx';
import { HealthIndicator } from './HealthIndicator.jsx';
import { ThemeToggle } from './ThemeToggle.jsx';

export function Header({ health, theme, onToggleTheme, onOpenSettings, onOpenPending, onOpenSaved, pendingCount = 0, savedCount = 0 }) {
  return (
    <header className="app-header">
      <div className="app-header-inner">
        <Brand />

        <Suspense fallback={null}>
          <HeaderSearch />
        </Suspense>

        <div className="header-right">
          <HealthIndicator health={health} />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          {pendingCount > 0 && (
            <button
              type="button"
              className="pending-badge"
              title="Pending Anki notes"
              onClick={onOpenPending}
            >
              {pendingCount} pending
            </button>
          )}
          {savedCount > 0 && (
            <button
              type="button"
              className="saved-badge"
              title="Saved notes"
              onClick={onOpenSaved}
            >
              {savedCount} saved
            </button>
          )}
          <Link href="/docs" className="button button-ghost settings-button" aria-label="Documentation">
            <BookIcon className="icon" />
            <span>Docs</span>
          </Link>
          <button type="button" className="button button-ghost settings-button" aria-label="Settings" onClick={onOpenSettings}>
            <GearIcon className="icon" />
            <span>Settings</span>
          </button>
        </div>
      </div>
    </header>
  );
}
