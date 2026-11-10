'use client';

const STEPS = [
  {
    number: 1,
    title: 'Look it up',
    text: 'LibreTranslate returns a main translation plus three alternatives.',
  },
  {
    number: 2,
    title: 'Pick your favourite',
    text: 'Add your own wording too if none of the suggestions fit.',
  },
  {
    number: 3,
    title: 'Send it to Anki',
    text: 'One click adds a note to the deck and note type you configured.',
  },
];

export function Steps() {
  return (
    <section className="steps">
      {STEPS.map((step) => (
        <article className="step" key={step.number}>
          <span className="step-number">{step.number}</span>
          <h2>{step.title}</h2>
          <p>{step.text}</p>
        </article>
      ))}
    </section>
  );
}
