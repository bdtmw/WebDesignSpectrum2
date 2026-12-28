import { INCLUDED, PACKAGES, STACK, STEPS, WHY } from './data';
import Examples from './Examples';
import LeadForm from './LeadForm';
import StepsScroll from '@/components/shared/StepsScroll';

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
    <h1><span>Build Your Startup MVP</span><span className="indent">Starting at <span className="price-pop">$999</span></span></h1>
    <div className="hero-row">
      <div className="media big mvp-hero-mock">
        <img src="/images/mvp/hero.webp" alt="Startup web application dashboard shown on a laptop and phone" width="1000" height="800" />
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
  const X = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>;
  const V = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>;
  return (
<section className="section bg-soft" id="compare">
  <div className="container">
    <div className="head-center">
      <span className="label">Why an MVP</span>
      <h2 className="section-title">Stop Spending Thousands Before Validating Your Idea.</h2>
    </div>
    <div className="vs-wrap reveal">
      <div className="vs-card vs-bad">
        <h3>Traditional Development</h3>
        <ul>{rows.map(([f, a]) => <li key={f}><span className="vs-ic">{X}</span><div><small>{f}</small>{a}</div></li>)}</ul>
      </div>
      <span className="vs-badge" aria-hidden="true">VS</span>
      <div className="vs-card vs-good">
        <span className="vs-tag">Recommended</span>
        <h3>Our MVP Approach</h3>
        <ul>{rows.map(([f, , b]) => <li key={f}><span className="vs-ic">{V}</span><div><small>{f}</small>{b}</div></li>)}</ul>
      </div>
    </div>
  </div>
</section>
  );
}

export function Included() {
  return (
<section className="section navy-band" id="included">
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
<section className="section red-section" id="examples">
<div className="wave top" aria-hidden="true" style={{"--wave-to":"var(--navy)"} as React.CSSProperties}><svg viewBox="0 0 1440 160" preserveAspectRatio="none"><path className="w1" d="M-200,90 C80,150 380,30 720,78 C1060,126 1260,36 1640,72 L1640,160 L-200,160 Z" /><path className="w2" d="M-200,118 C160,64 480,152 820,108 C1120,70 1320,132 1640,98 L1640,160 L-200,160 Z" /><path className="w3" d="M-200,140 C200,108 520,162 800,134 C1080,106 1280,154 1640,126 L1640,160 L-200,160 Z" /></svg></div>
<svg className="deco deco-rings" style={{right:"-120px",bottom:"40px",width:"420px"}} viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1.5"><circle cx="200" cy="200" r="70" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="170" /><circle cx="200" cy="200" r="198" strokeDasharray="4 10" /></g></svg>
<svg className="deco deco-dots" style={{left:"6%",top:"150px",width:"130px"}} viewBox="0 0 160 160" aria-hidden="true"><defs><pattern id="dots-ex" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="rgba(255,255,255,.28)" /></pattern></defs><rect width="160" height="160" fill="url(#dots-ex)" /></svg>
<div className="deco deco-blob" aria-hidden="true"></div>
  <div className="container">
    <div className="head-center">
      <span className="label">Types of MVPs we can build</span>
      <h2 className="section-title">Whatever Your Startup Idea, Let&apos;s Build It.</h2>
      <p>Tap any example to see the included features and estimated timeline.</p>
    </div>
    <Examples />
  </div>
<div className="wave" aria-hidden="true" style={{"--wave-to":"var(--navy)"} as React.CSSProperties}><svg viewBox="0 0 1440 160" preserveAspectRatio="none"><path className="w1" d="M-200,90 C80,150 380,30 720,78 C1060,126 1260,36 1640,72 L1640,160 L-200,160 Z" /><path className="w2" d="M-200,118 C160,64 480,152 820,108 C1120,70 1320,132 1640,98 L1640,160 L-200,160 Z" /><path className="w3" d="M-200,140 C200,108 520,162 800,134 C1080,106 1280,154 1640,126 L1640,160 L-200,160 Z" /></svg></div>
</section>
  );
}

export function Process() {
  return (
    <StepsScroll
      dark
      label="Our development process"
      title="From Idea to MVP in 5 Simple Steps"
      intro="A clear path from first conversation to a launched product."
      steps={STEPS.map(([title, text], i) => ({ n: String(i + 1).padStart(2, '0'), title, text, img: `/images/mvp/${IMGS[i]}.webp`, alt: ALTS[i] }))}
    />
  );
}

export const MVP_PROJECTS = [
  { title: 'No Code Tool', tag: 'AI SaaS', note: 'AI website builder: describe a site in plain English and watch it get built, then edit visually and publish.', img: 'no-code-tool', c1: '#12081F', c2: '#7C3AED', alt: 'No Code Tool AI website builder home screen with prompt box and templates' },
  { title: 'divieight', tag: 'Real Estate Platform', note: 'Fractional home co-ownership marketplace with vetted co-owners, property listings and automated legal documents.', img: 'divieight', c1: '#0F4C5C', c2: '#5FB3B3', alt: 'divieight fractional real estate co-ownership platform homepage' },
  { title: 'EcomineX', tag: 'Crypto Platform', note: 'Crypto mining hosting platform: machine purchase, hosting services, profit calculator and appointment booking.', img: 'ecominex', c1: '#06150C', c2: '#10B981', alt: 'EcomineX crypto mining hosting platform website' },
  { title: 'TAPro', tag: 'SaaS Dashboard', note: 'NFC and QR product activation platform where business owners manage review links, with an admin panel for codes, batches and scans.', img: 'tapro', c1: '#1A1A1A', c2: '#C6E63A', alt: 'TAPro NFC and QR review activation platform with admin dashboard' },
];

export function Portfolio() {
  return (
<section className="section bg-soft" id="portfolio">
  <div className="container">
    <div className="head-center">
      <span className="label">Portfolio showcase</span>
      <h2 className="section-title">Real Projects. Real Development.</h2>
      <p>Products we have designed and built, from AI tools to marketplaces and dashboards.</p>
    </div>
    <div className="projects">
      {MVP_PROJECTS.map(p => (
        <a href="#quote" className="project pf" key={p.title} style={{"--c1":p.c1,"--c2":p.c2} as React.CSSProperties}>
          <div className="cover">
            <span className="cover-tag">{p.tag}</span>
            <div className="frame"><div className="fbar"><i></i><i></i><i></i></div><div className="scr"><img src={`/images/mvp/portfolio/${p.img}.webp`} alt={p.alt} loading="lazy" /></div></div>
          </div>
          <div className="ptop"><div><h3>{p.title}</h3><span className="shot-note">{p.note}</span></div><span className="go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M8 7h9v9" /></svg></span></div>
        </a>
      ))}
    </div>
    <div className="stack-row">
      <span className="label">Built with modern, reliable technologies</span>
      <div className="chips">{STACK.map(t => <span className="chip" key={t}>{t}</span>)}</div>
    </div>
    <div className="center"><a href="#quote" className="btn btn-dark">Start Your Project <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></a></div>
  </div>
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
          <div className="starting">Starting at</div>
          <div className="price">{p.price}</div>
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
<section className="section" id="why">
  <div className="container why-grid">
    <div className="why-left reveal">
      <span className="label">Why choose Web Design Spectrum?</span>
      <h2 className="section-title">Your Development Partner, Not Just a Development Agency.</h2>
      <p>Whether you are validating a first idea or planning the next release, you work with a team that stays with you from scope to source code.</p>
      <a href="#quote" className="btn btn-pink" data-cta="why">Discuss Your Idea <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></a>
    </div>
    <div className="why-cards">
      {WHY.map(([t, d], i) => (
        <div className="why-item reveal" key={t}>
          <div className="why-top"><span className="why-n">{String(i + 1).padStart(2, '0')}</span><span className="why-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg></span></div>
          <h3>{t}</h3>
          <p>{d}</p>
        </div>
      ))}
    </div>
  </div>
</section>
  );
}

export function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
<section className="section navy-band" id="faq">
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
