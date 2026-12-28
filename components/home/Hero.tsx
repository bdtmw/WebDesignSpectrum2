import Image from 'next/image';
import { PORTFOLIO_BASE } from '@/lib/assets';

export default function Hero() {
  return (
    <>
<section className="hero gridlines red-section">
<svg className="deco deco-rings" style={{right:"-140px",top:"-60px",width:"560px"}} viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1.5"><circle cx="200" cy="200" r="70" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="170" /><circle cx="200" cy="200" r="198" strokeDasharray="4 10" /></g></svg>
<svg className="deco deco-dots" style={{left:"3%",bottom:"120px",width:"150px"}} viewBox="0 0 160 160" aria-hidden="true"><defs><pattern id="dots-hero" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="rgba(255,255,255,.28)" /></pattern></defs><rect width="160" height="160" fill="url(#dots-hero)" /></svg>
<div className="deco deco-blob" aria-hidden="true"></div>
  <div className="container">
    <span className="pill">Small Business Web Design in Texas</span>
    <h1><span>Texas web design</span><span className="indent">that <span className="accent">sells</span></span></h1>
    <div className="hero-row home-hero">
      <div className="home-hero-main">
        <div className="hero-side">
          <p>Web Design Spectrum is a Texas web design agency, based in Spring near Houston, building affordable, SEO-friendly websites for small businesses, built to get found on Google and in AI search like ChatGPT and to turn visitors into calls.</p>
          <p className="sub">Trusted by 120+ small businesses. Serving Texas, including Houston and Spring.</p>
          <div className="hero-ctas">
            <a href="#quote" className="btn btn-pink" data-cta="hero">Get My Free Quote <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></a>
            <a href="#work" className="btn btn-line">See Our Work</a>
          </div>
        </div>
        <div className="media big shot mock">
          <Image src="/images/smothered-website-laptop-mockup.webp" alt="Smothered chocolate-covered strawberries website shown on a laptop, designed by Web Design Spectrum" width={1600} height={772} sizes="(max-width: 1100px) 100vw, 60vw" priority />
        </div>
      </div>
      <div className="media small shot home-hero-tall">
        <Image src={`${PORTFOLIO_BASE}/website5.webp`} alt="VTR motorsport apparel online store designed by Web Design Spectrum" width={1000} height={3095} sizes="(max-width: 900px) 100vw, 40vw" />
        <a className="rating-chip" href="https://www.trustpilot.com/review/webdesignspectrum.com" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><span>Client reviews on Trustpilot ↗</span></a>
      </div>
    </div>
  </div>
<div className="wave" aria-hidden="true" style={{"--wave-to":"#ffffff"} as React.CSSProperties}><svg viewBox="0 0 1440 160" preserveAspectRatio="none"><path className="w1" d="M-200,90 C80,150 380,30 720,78 C1060,126 1260,36 1640,72 L1640,160 L-200,160 Z" /><path className="w2" d="M-200,118 C160,64 480,152 820,108 C1120,70 1320,132 1640,98 L1640,160 L-200,160 Z" /><path className="w3" d="M-200,140 C200,108 520,162 800,134 C1080,106 1280,154 1640,126 L1640,160 L-200,160 Z" /></svg></div>
</section>
    </>
  );
}
