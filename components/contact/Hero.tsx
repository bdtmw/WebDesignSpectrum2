export default function Hero() {
  return (
<section className="hero gridlines red-section">
<svg className="deco deco-rings" style={{right:"-140px",top:"-60px",width:"560px"}} viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1.5"><circle cx="200" cy="200" r="70" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="170" /><circle cx="200" cy="200" r="198" strokeDasharray="4 10" /></g></svg>
<div className="deco deco-blob" aria-hidden="true"></div>
  <div className="container">
    <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Contact</span></nav>
    <span className="pill">Contact us</span>
    <h1><span>Let's talk about</span><span className="indent">your <span className="accent">website</span></span></h1>
    <div className="hero-row">
      <div className="media big seo-card">
        <div className="seo-card-head"><span className="dotrow" aria-hidden="true"><i></i><i></i><i></i></span><span>What you can expect</span></div>
        <ul className="checks">
          <li><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span> Reply from a project manager within 12 hours</li>
          <li><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span> Free homepage mockup before you commit</li>
          <li><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span> Fixed price quote, no hidden fees</li>
          <li><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span> Plain English, no jargon</li>
        </ul>
      </div>
      <div className="hero-side">
        <p>Questions, a quote or just not sure where to start? Call, email or send the short form below. A real person will get back to you.</p>
        <p className="sub">Prefer a call? We're happy to talk it through.</p>
        <div className="hero-ctas">
          <a href="#quote" className="btn btn-pink" data-cta="hero">Get a Free Quote <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></a>
          <a href="tel:+13072183240" className="btn btn-line" data-cta="hero-phone">(307) 218-3240</a>
        </div>
      </div>
    </div>
  </div>
<div className="wave" aria-hidden="true" style={{"--wave-to":"#ffffff"} as React.CSSProperties}><svg viewBox="0 0 1440 160" preserveAspectRatio="none"><path className="w1" d="M-200,90 C80,150 380,30 720,78 C1060,126 1260,36 1640,72 L1640,160 L-200,160 Z" /><path className="w2" d="M-200,118 C160,64 480,152 820,108 C1120,70 1320,132 1640,98 L1640,160 L-200,160 Z" /><path className="w3" d="M-200,140 C200,108 520,162 800,134 C1080,106 1280,154 1640,126 L1640,160 L-200,160 Z" /></svg></div>
</section>
  );
}
