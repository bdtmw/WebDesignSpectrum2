'use client';

import { useState } from 'react';
import type { Review } from '@/lib/reviews';

const Star = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg>;

export default function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  const [i, setI] = useState(0);
  const n = reviews.length;
  const go = (k: number) => setI((k + n) % n);
  const r = reviews[i];

  return (
    <div className="rv" role="region" aria-roledescription="carousel" aria-label="Client reviews" onKeyDown={e => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); }}>
      <article className="rv-card" key={i} aria-live="polite">
        <div className="rv-visual" aria-hidden="true">
          <span className="rv-quote">&ldquo;</span>
          <span className="rv-avatar">{r.initials}</span>
          <div className="rv-stars">{Array.from({ length: r.rating }).map((_, k) => <Star key={k} />)}</div>
          <span className="rv-verified"><Star /> Verified review</span>
        </div>
        <div className="rv-body">
          <div className="rv-top">
            <span className="rv-source"><span className="rv-tp"><Star /></span>Trustpilot</span>
            <div className="rv-rate">
              <span className="rv-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8M15 7h6v6" /></svg>{r.rating.toFixed(1)}</span>
              <small>Rated {r.rating} out of 5</small>
            </div>
          </div>
          <div className="rv-main">
            <h3>{r.service}</h3>
            <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
          </div>
          <div className="rv-foot">
            <div><strong>{r.name}</strong><span>Client · {r.date}</span></div>
            <a href={r.url} target="_blank" rel="noopener">Read on Trustpilot <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          </div>
        </div>
      </article>
      <div className="rv-nav">
        <button type="button" onClick={() => go(i - 1)} aria-label="Previous review"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg></button>
        <div className="rv-dots" role="tablist" aria-label="Choose review">
          {reviews.map((x, k) => <button type="button" key={x.name} role="tab" aria-selected={k === i} aria-label={`Review ${k + 1}: ${x.name}`} className={k === i ? 'on' : ''} onClick={() => go(k)} />)}
        </div>
        <button type="button" onClick={() => go(i + 1)} aria-label="Next review"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></button>
      </div>
    </div>
  );
}
