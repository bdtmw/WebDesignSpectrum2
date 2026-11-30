import { INCLUDED, PACKAGES, STACK, STEPS, WHY } from './data';
import { Laptop, Phone } from './MockUI';
import Examples from './Examples';
import LeadForm from './LeadForm';
import StepsScroll from '@/components/shared/StepsScroll';
import PortfolioGrid from '@/components/shared/PortfolioGrid';

const IMGS = ['01-discovery', '02-planning', '03-design', '04-development', '05-launch'];
const ALTS = ['Founder and consultant discussing a new app idea', 'Team planning product features on a whiteboard', 'Designer creating app screens and wireframes', 'Developer building the application', 'Team celebrating the launch of their new app'];

export function Hero() {
  return (
<section className="hero gridlines red-section">
<svg className="deco deco-rings" style={{right:"-140px",top:"-60px",width:"560px"}} viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1.5"><circle cx="200" cy="200" r="70" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="170" /><circle cx="200" cy="200" r="198" strokeDasharray="4 10" /></g></svg>
<svg className="deco deco-dots" style={{left:"3%",bottom:"120px",width:"150px"}} viewBox="0 0 160 160" aria-hidden="true"><defs><pattern id="dots-mvp" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="rgba(255,255,255,.28)" /></pattern></defs><rect width="160" height="160" fill="url(#dots-mvp)" /></svg>
<div className="deco deco-blob" aria-hidden="true"></div>
  <div className="container">
    <span className="pill">Affordable MVP Development for Startups</span>
    <h1><span>Build Your Startup MVP</span><span className="indent">Starting at <span className="accent">$999</span></span></h1>
    <div className="hero-row">
      <div className="media big mvp-hero-mock">
        <Laptop variant="dashboard" title="Startup Dashboard" />
        <div className="mvp-hero-phone"><Phone variant="cards" title="Your App" /></div>
      </div>
      <div className="hero-side">
        <p>Turn your idea into a functional digital product. Build, launch and validate your startup without unnecessary development costs.</p>
        <p className="sub">Custom Development &bull; Source Code Ownership &bull; Estimated 2&ndash;3 Week Delivery</p>
        <div className="hero-ctas">
          <a href="#quote" className="btn btn-pink" data-cta="hero">Discuss Your Idea <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></a>
          <a href="#examples" className="btn btn-line">Explore MVP Examples</a>
        </div>
      </div>
    </div>
  </div>
<div className="wave" aria-hidden="true" style={{"--wave-to":"#ffffff"} as React.CSSProperties}><svg viewBox="0 0 1440 160" preserveAspectRatio="none"><path className="w1" d="M-200,90 C80,150 380,30 720,78 C1060,126 1260,36 1640,72 L1640,160 L-200,160 Z" /><path className="w2" d="M-200,118 C160,64 480,152 820,108 C1120,70 1320,132 1640,98 L1640,160 L-200,160 Z" /><path className="w3" d="M-200,140 C200,108 520,162 800,134 C1080,106 1280,154 1640,126 L1640,160 L-200,160 Z" /></svg></div>
</section>
  );
}

export function Trust() {
  const items = [
    ['Custom', 'Custom Development', 'Built around your idea', 'Not a template: your workflow, your screens.'],
    ['100%', 'Source Code Ownership', 'The code is yours', 'Full handover after completion and payment.'],
    ['Clear', 'Transparent Pricing', 'Know the cost upfront', 'Fixed starter price with scope agreed first.'],
    ['Bug', 'Post-Launch Bug Support', 'We stay after launch', 'Fixes included for a set period after go-live.'],
  ];
  return (
<section className="section" id="trust" style={{paddingBottom:"40px"}}>
  <div className="container">
    <div className="stats" id="stats">
      {items.map(([n, c, h, p]) => (
        <div className="stat" key={c}><div><div className="num">{n}</div><div className="cap">{c}</div></div><div><hr /><h3>{h}</h3><p>{p}</p></div></div>
      ))}
    </div>
  </div>
</section>
  );
}

export function Compare() {
  const rows = [
    ['Investment', 'High initial investment', 'Affordable starting price'],
    ['Timeline', 'Long development cycles', 'Focused development'],
    ['Features', 'Unnecessary features', 'Essential features first'],
    ['Risk', 'Higher financial risk', 'Reduced initial investment'],
    ['Feedback', 'Delayed market validation', 'Earlier user feedback'],
  ];
  return (
<section className="section" id="compare">
  <div className="container">
    <div className="head-center">
      <span className="label">Why an MVP</span>
      <h2 className="section-title">Stop Spending Thousands Before Validating Your Idea.</h2>
    </div>
    <div className="compare-wrap reveal">
      <table className="compare">
        <thead><tr><th scope="col"><span className="sr">Factor</span></th><th scope="col">Traditional Development</th><th scope="col" className="us">Our MVP Approach</th></tr></thead>
        <tbody>{rows.map(([f, a, b]) => <tr key={f}><th scope="row">{f}</th><td className="them">{a}</td><td className="us">{b}</td></tr>)}</tbody>
      </table>
    </div>
  </div>
</section>
  );
}

export function Included() {
  return (
<section className="section bg-soft" id="included">
  <div className="container">
    <div className="head-center">
      <span className="label">What you get for $999</span>
      <h2 className="section-title">Everything You Need to Build Your First MVP</h2>
    </div>
    <div className="svc">
      {INCLUDED.map(([t, d], i) => (
        <details className="reveal" key={t} open={i === 0}>
          <summary><span className="plus" aria-hidden="true">+</span><h3>{t}</h3><span className="from">Included</span></summary>
          <div className="svc-body"><span className="spacer"></span>
            <div><p>{d}</p><a href="#quote" className="btn btn-pink btn-sm">Discuss your project <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></a></div>
          </div>
        </details>
      ))}
    </div>
  </div>
</section>
  );
}

export function ExamplesSection() {
  return (
<section className="section" id="examples">
  <div className="container">
    <div className="head-center">
      <span className="label">Types of MVPs we can build</span>
      <h2 className="section-title">Whatever Your Startup Idea, Let&apos;s Build It.</h2>
      <p>Tap any example to see the included features and estimated timeline.</p>
    </div>
    <Examples />
  </div>
</section>
  );
}

export function Process() {
  return (
    <StepsScroll
      label="Our development process"
      title="From Idea to MVP in 5 Simple Steps"
      intro="A clear path from first conversation to a launched product."
      steps={STEPS.map(([title, text], i) => ({ n: String(i + 1).padStart(2, '0'), title, text, img: `/images/mvp/${IMGS[i]}.webp`, alt: ALTS[i] }))}
    />
  );
}

export function Portfolio() {
  return (
<section className="section bg-soft" id="portfolio">
  <div className="container">
    <div className="head-center">
      <span className="label">Portfolio showcase</span>
      <h2 className="section-title">Real Projects. Real Development.</h2>
      <p>A selection of projects we have designed and built for clients.</p>
    </div>
    <PortfolioGrid />
    <div className="center"><a href="/portfolio" className="btn btn-dark">View Full Portfolio <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></a></div>
  </div>
</section>
  );
}

export function Stack() {
  return (
<section className="section red-section" id="stack">
<svg className="deco deco-rings" style={{right:"-120px",bottom:"40px",width:"420px"}} viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1.5"><circle cx="200" cy="200" r="70" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="170" /><circle cx="200" cy="200" r="198" strokeDasharray="4 10" /></g></svg>
<svg className="deco deco-dots" style={{left:"6%",top:"150px",width:"150px"}} viewBox="0 0 160 160" aria-hidden="true"><defs><pattern id="dots-stk" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="rgba(255,255,255,.28)" /></pattern></defs><rect width="160" height="160" fill="url(#dots-stk)" /></svg>
<div className="deco deco-blob" aria-hidden="true"></div>
<div className="wave top" aria-hidden="true" style={{"--wave-to":"#ffffff"} as React.CSSProperties}><svg viewBox="0 0 1440 160" preserveAspectRatio="none"><path className="w1" d="M-200,90 C80,150 380,30 720,78 C1060,126 1260,36 1640,72 L1640,160 L-200,160 Z" /><path className="w2" d="M-200,118 C160,64 480,152 820,108 C1120,70 1320,132 1640,98 L1640,160 L-200,160 Z" /><path className="w3" d="M-200,140 C200,108 520,162 800,134 C1080,106 1280,154 1640,126 L1640,160 L-200,160 Z" /></svg></div>
  <div className="container">
    <div className="head-center">
      <span className="label">Technology stack</span>
      <h2 className="section-title">Built With Modern, Reliable Technologies</h2>
    </div>
    <div className="chips">{STACK.map(s => <span className="chip" key={s}>{s}</span>)}</div>
  </div>
<div className="wave" aria-hidden="true" style={{"--wave-to":"#ffffff"} as React.CSSProperties}><svg viewBox="0 0 1440 160" preserveAspectRatio="none"><path className="w1" d="M-200,90 C80,150 380,30 720,78 C1060,126 1260,36 1640,72 L1640,160 L-200,160 Z" /><path className="w2" d="M-200,118 C160,64 480,152 820,108 C1120,70 1320,132 1640,98 L1640,160 L-200,160 Z" /><path className="w3" d="M-200,140 C200,108 520,162 800,134 C1080,106 1280,154 1640,126 L1640,160 L-200,160 Z" /></svg></div>
</section>
  );
}

export function Pricing() {
  return (
<section className="section gridlines" id="pricing" style={{textAlign:"center"}}>
  <span className="pricing-dots" aria-hidden="true"></span>
  <div className="container">
    <div className="head-center reveal" style={{marginBottom:"40px"}}>
      <span className="label">Pricing packages</span>
      <h2 className="section-title">Start Small. Scale When You&apos;re Ready.</h2>
    </div>
    <div className="plans">
      {PACKAGES.map(p => (
        <div className={`plan${p.featured ? ' pop' : ''}`} key={p.name}>
          <div className="plan-top"><h3>{p.name}</h3>{p.featured && <span className="badge">The $999 offer</span>}</div>
          <p className="for">{p.best}</p>
          <div className="price">{p.price}<small> starting at</small></div>
          <ul>{p.items.map(i => <li key={i}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>{i}</li>)}</ul>
          <a href="#quote" className={`btn ${p.featured ? 'btn-pink' : 'btn-line'}`} data-cta={`pricing-${p.name}`}>Discuss Your Project</a>
        </div>
      ))}
    </div>
    <p className="guarantee reveal">Hosting, paid APIs, third-party subscriptions and additional features are quoted separately.</p>
  </div>
</section>
  );
}

export function Why() {
  return (
<section className="section bg-soft" id="why">
  <div className="container">
    <div className="about-grid">
      <div><span className="label">Why choose Web Design Spectrum?</span><h2 className="section-title">Your Development Partner, Not Just a Development Agency.</h2></div>
      <ul className="promise reveal" style={{marginTop:"28px",gap:"18px"}}>
        {WHY.map(w => <li key={w} style={{fontSize:"19px"}}><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span>{w}</li>)}
      </ul>
    </div>
  </div>
</section>
  );
}

export function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
<section className="section" id="faq">
  <div className="container">
    <div className="head-center">
      <span className="label">Frequently asked questions</span>
      <h2 className="section-title">Questions Founders Ask Us</h2>
    </div>
    <div className="faq">
      {faqs.map((f, i) => <details className="reveal" key={f.q} open={i === 0}><summary>{f.q}<span className="x" aria-hidden="true"></span></summary><p>{f.a}</p></details>)}
    </div>
  </div>
</section>
  );
}

export function FinalCta() {
  return (
<section className="section" id="quote">
  <div className="container contact-grid">
    <div className="reveal contact-card red-section">
<svg className="deco deco-rings" style={{right:"-180px",bottom:"-160px",width:"420px"}} viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1.5"><circle cx="200" cy="200" r="70" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="170" /><circle cx="200" cy="200" r="198" strokeDasharray="4 10" /></g></svg>
<div className="deco deco-blob" aria-hidden="true"></div>
      <span className="label">Free project consultation</span>
      <h2 className="section-title">Your Startup Idea Deserves to Be Built.</h2>
      <p style={{marginTop:"18px"}}>Tell us what you want to build. Our team will help you define the right MVP scope, estimated cost and development timeline.</p>
      <ul className="promise" style={{marginTop:"28px"}}>
        <li><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span>Reply from a project manager within 12 hours</li>
        <li><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span>Clear scope, cost and timeline</li>
        <li><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span>No obligation</li>
      </ul>
      <div className="contact-info">
        <div><h4>Phone</h4><a href="tel:+13072183240" data-cta="quote-phone">(307) 218-3240</a></div>
        <div><h4>Email</h4><a href="mailto:info@webdesignspectrum.com">info@webdesignspectrum.com</a></div>
      </div>
    </div>
    <div className="form-panel reveal"><LeadForm /></div>
  </div>
</section>
  );
}
