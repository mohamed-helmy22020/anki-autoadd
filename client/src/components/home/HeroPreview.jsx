'use client';

export function HeroPreview() {
  return (
    <div className="hero-preview" aria-hidden="true">
      <div className="preview-top">
        <span className="preview-pill">English → Arabic</span>
        <span className="preview-dot" />
      </div>
      <p className="preview-sentence">
        The <span className="preview-chip is-selected">library</span> is open
      </p>
      <p className="preview-translation" dir="rtl">
        المكتبة مفتوحة
      </p>
      <div className="preview-alts">
        <span>LibreTranslate</span>
        <span>Google Translate</span>
        <span>+ Save for later</span>
      </div>
      <div className="preview-action">+ Add to Anki</div>
    </div>
  );
}
