'use client';

import { HeroPreview } from './HeroPreview.jsx';
import { LookupForm } from './LookupForm.jsx';
import { RecentWords } from './RecentWords.jsx';
import { ServiceWarning } from './ServiceWarning.jsx';

export function Hero({ health, recent, source, target, onPairChange, onClearRecent }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Words &amp; sentences → Anki</p>
        <h1>
          Turn any word or sentence
          <br />
          into a flashcard.
        </h1>
        <p className="hero-lead">
          Look up a word or a full sentence, compare translations side by side, and send the one
          you like straight to your Anki deck.
        </p>

        <LookupForm source={source} target={target} onPairChange={onPairChange} />
        <RecentWords
          words={recent}
          source={source}
          target={target}
          onClear={onClearRecent}
        />
        <ServiceWarning health={health} />
      </div>

      <HeroPreview />
    </section>
  );
}
