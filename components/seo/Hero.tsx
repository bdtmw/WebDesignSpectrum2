
export default function Hero() {
  return (
    <>
<section className="hero gridlines red-section">
<svg className="deco deco-rings" style={{right:"-140px",top:"-60px",width:"560px"}} viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1.5"><circle cx="200" cy="200" r="70" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="170" /><circle cx="200" cy="200" r="198" strokeDasharray="4 10" /></g></svg>
<svg className="deco deco-dots" style={{left:"3%",bottom:"120px",width:"150px"}} viewBox="0 0 160 160" aria-hidden="true"><defs><pattern id="dots-hero" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="rgba(255,255,255,.28)" /></pattern></defs><rect width="160" height="160" fill="url(#dots-hero)" /></svg>
<div className="deco deco-blob" aria-hidden="true"></div>
  <div className="container">
    <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">SEO-Friendly Web Design</span></nav>
    <span className="pill">SEO-Friendly Web Design</span>
    <h1><span>SEO-friendly web design</span><span className="indent">that gets you <span className="accent">found</span></span></h1>
    <div className="hero-row">
      <div className="media big seo-card">
        <div className="seo-card-head"><span className="dotrow" aria-hidden="true"><i></i><i></i><i></i></span><span>Built into every site</span></div>
        <ul className="checks"><li><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span>Fast load times</li><li><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span>Mobile-first layout</li><li><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span>Clean site structure</li><li><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span>On-page SEO</li><li><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span>Schema markup</li><li><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span>AI search ready</li></ul>
      </div>
      <div className="hero-side">
        <p>Your website should bring in customers, not just look good. We build small business websites with SEO in the code, structure and content from day one, so Google and AI search can find, understand and recommend you.</p>
        <p className="sub">Fixed prices. No ranking guarantees, no jargon, just solid foundations.</p>
        <div className="hero-ctas">
          <a href="#quote" className="btn btn-pink" data-cta="hero">Get a Free Quote <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></a>
          <a href="#included" className="btn btn-line">What's Included</a>
        </div>
      </div>
    </div>
  </div>
<div className="wave" aria-hidden="true" style={{"--wave-to":"#ffffff"} as React.CSSProperties}><svg viewBox="0 0 1440 160" preserveAspectRatio="none"><path className="w1" d="M-200,90 C80,150 380,30 720,78 C1060,126 1260,36 1640,72 L1640,160 L-200,160 Z" /><path className="w2" d="M-200,118 C160,64 480,152 820,108 C1120,70 1320,132 1640,98 L1640,160 L-200,160 Z" /><path className="w3" d="M-200,140 C200,108 520,162 800,134 C1080,106 1280,154 1640,126 L1640,160 L-200,160 Z" /></svg></div>
</section>
    </>
  );
}
