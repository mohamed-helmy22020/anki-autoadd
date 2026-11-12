'use client';

const STEPS = [
  {
    number: 1,
    title: 'Look it up',
    text: 'Type a word or a full sentence. On a sentence, click any word to see just that word.',
  },
  {
    number: 2,
    title: 'Pick your favourite',
    text: 'LibreTranslate and Google Translate side by side, plus alternatives you can edit.',
  },
  {
    number: 3,
    title: 'Send it to Anki',
    text: 'Add straight to Anki, save for later, or keep the offline queue until services return.',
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
