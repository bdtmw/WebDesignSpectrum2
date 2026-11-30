
export default function Reviews({ label = 'Client satisfaction', title = 'What small business owners say about us', from = 'var(--soft)', to = '#ffffff' }: { label?: string; title?: string; from?: string; to?: string }) {
  return (
    <>
<section className="section dark red-section" id="reviews">
<div className="wave top" aria-hidden="true" style={{"--wave-to":from} as React.CSSProperties}><svg viewBox="0 0 1440 160" preserveAspectRatio="none"><path className="w1" d="M-200,90 C80,150 380,30 720,78 C1060,126 1260,36 1640,72 L1640,160 L-200,160 Z" /><path className="w2" d="M-200,118 C160,64 480,152 820,108 C1120,70 1320,132 1640,98 L1640,160 L-200,160 Z" /><path className="w3" d="M-200,140 C200,108 520,162 800,134 C1080,106 1280,154 1640,126 L1640,160 L-200,160 Z" /></svg></div>
<svg className="deco deco-rings" style={{left:"-160px",top:"120px",width:"480px"}} viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1.5"><circle cx="200" cy="200" r="70" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="170" /><circle cx="200" cy="200" r="198" strokeDasharray="4 10" /></g></svg>
<svg className="deco deco-dots" style={{right:"4%",top:"170px",width:"140px"}} viewBox="0 0 160 160" aria-hidden="true"><defs><pattern id="dots-rev" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="rgba(255,255,255,.28)" /></pattern></defs><rect width="160" height="160" fill="url(#dots-rev)" /></svg>
<div className="deco deco-blob" aria-hidden="true"></div>
  <div className="head-center">
    <span className="label">{label}</span>
    <h2 className="section-title">{title}</h2>
  </div>
  <div className="t-track" id="tTrack">
    <figure className="t-card">
      <div className="t-stars" aria-label="Rated 5 out of 5"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg></div>
      <blockquote>&ldquo;He delivered exactly what I wanted and more.&rdquo;</blockquote>
      <figcaption className="t-who"><span className="pic initials" aria-hidden="true" style={{background:"var(--navy-50)"}}>KS</span><div><strong>Kevin S.</strong><span>Logo, website &amp; business cards</span></div><a className="src" href="https://www.trustpilot.com/review/webdesignspectrum.com?stars=5" target="_blank" rel="noopener">Trustpilot · Mar 2025 ↗</a></figcaption>
    </figure>
    <figure className="t-card">
      <div className="t-stars" aria-label="Rated 5 out of 5"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg></div>
      <blockquote>&ldquo;A lot better than the first time. Site looks great.&rdquo;</blockquote>
      <figcaption className="t-who"><span className="pic initials" aria-hidden="true" style={{background:"var(--crimson-50)"}}>DA</span><div><strong>Dawn A.</strong><span>Website</span></div><a className="src" href="https://www.trustpilot.com/review/webdesignspectrum.com?stars=5" target="_blank" rel="noopener">Trustpilot · Sep 2026 ↗</a></figcaption>
    </figure>
    <figure className="t-card">
      <div className="t-stars" aria-label="Rated 5 out of 5"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg></div>
      <blockquote>&ldquo;Jack has been top notch on listening to my desires for my company.&rdquo;</blockquote>
      <figcaption className="t-who"><span className="pic initials" aria-hidden="true" style={{background:"var(--warm-50)"}}>KP</span><div><strong>Kurt P.</strong><span>Logo &amp; branding</span></div><a className="src" href="https://www.trustpilot.com/review/webdesignspectrum.com?stars=5" target="_blank" rel="noopener">Trustpilot · Mar 2025 ↗</a></figcaption>
    </figure>
  </div>
  <div className="t-nav">
    <button type="button" id="tPrev" aria-label="Previous review"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg></button>
    <button type="button" id="tNext" aria-label="Next review"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg></button>
  </div>
<div className="wave" aria-hidden="true" style={{"--wave-to":to} as React.CSSProperties}><svg viewBox="0 0 1440 160" preserveAspectRatio="none"><path className="w1" d="M-200,90 C80,150 380,30 720,78 C1060,126 1260,36 1640,72 L1640,160 L-200,160 Z" /><path className="w2" d="M-200,118 C160,64 480,152 820,108 C1120,70 1320,132 1640,98 L1640,160 L-200,160 Z" /><path className="w3" d="M-200,140 C200,108 520,162 800,134 C1080,106 1280,154 1640,126 L1640,160 L-200,160 Z" /></svg></div>
</section>
    </>
  );
}
