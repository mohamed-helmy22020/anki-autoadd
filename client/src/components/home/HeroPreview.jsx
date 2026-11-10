'use client';

export function HeroPreview() {
  return (
    <div className="hero-preview" aria-hidden="true">
      <div className="preview-top">
        <span className="preview-pill">English → Arabic</span>
        <span className="preview-dot" />
      </div>
      <p className="preview-word">serendipity</p>
      <p className="preview-translation" dir="rtl">
        صدفة سعيدة
      </p>
      <div className="preview-alts">
        <span>حسن الحظ</span>
        <span>مصادفة</span>
        <span>سعادة</span>
      </div>
      <div className="preview-action">+ Add to Anki</div>
    </div>
  );
}
