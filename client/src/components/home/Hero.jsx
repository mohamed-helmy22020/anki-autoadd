'use client';

import { HeroPreview } from './HeroPreview.jsx';
import { LookupForm } from './LookupForm.jsx';
import { RecentWords } from './RecentWords.jsx';
import { ServiceWarning } from './ServiceWarning.jsx';

export function Hero({ health, recent }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">LibreTranslate → Anki</p>
        <h1>
          Turn a word into
          <br />
          a flashcard.
        </h1>
        <p className="hero-lead">
          Look up a word, compare a few translations, and send the one you like straight to your
          Anki deck.
        </p>

        <LookupForm />
        <RecentWords words={recent} />
        <ServiceWarning health={health} />
      </div>

      <HeroPreview />
    </section>
  );
}
