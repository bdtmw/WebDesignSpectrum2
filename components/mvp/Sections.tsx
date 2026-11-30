import { FAQS, INCLUDED, PACKAGES, PORTFOLIO, STACK, STEPS, WHY } from './data';
import { Laptop, Phone } from './MockUI';
import Examples from './Examples';
import LeadForm from './LeadForm';

const Check = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>;
const Cross = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>;
const Arrow = () => <span aria-hidden="true"> →</span>;

export function Header() {
  return (
    <header className="mvp-header">
      <div className="mvp-wrap mvp-nav">
        <a href="/mvp-development" aria-label="Web Design Spectrum"><img src="/brand/logo.png" alt="Web Design Spectrum" width="800" height="103" className="mvp-logo" /></a>
        <nav aria-label="Main"><a href="#included">What&apos;s Included</a><a href="#examples">MVP Examples</a><a href="#process">Our Process</a><a href="#portfolio">Portfolio</a><a href="#plans">Pricing</a></nav>
        <a href="#start" className="mvp-btn mvp-btn-red mvp-btn-sm" data-cta="header">Book a Free Consultation</a>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="mvp-hero">
      <div className="mvp-wrap mvp-hero-grid">
        <div>
          <span className="mvp-eyebrow">Affordable MVP Development for Startups</span>
          <h1>Build Your Startup MVP Starting at <em>$999</em></h1>
          <p className="mvp-lead">Turn your idea into a functional digital product. Build, launch and validate your startup without unnecessary development costs.</p>
          <div className="mvp-cta-row">
            <a href="#start" className="mvp-btn mvp-btn-red" data-cta="hero">Discuss Your Idea<Arrow /></a>
            <a href="#examples" className="mvp-btn mvp-btn-line">Explore MVP Examples</a>
          </div>
          <p className="mvp-hero-meta">Custom Development <i>•</i> Source Code Ownership <i>•</i> Estimated 2–3 Week Delivery</p>
        </div>
        <div className="mvp-hero-visual" aria-hidden="false">
          <div className="mvp-blob" aria-hidden="true" />
          <Laptop variant="dashboard" title="Startup Dashboard" />
          <div className="mvp-hero-phone"><Phone variant="cards" title="Your App" /></div>
        </div>
      </div>
    </section>
  );
}

export function Trust() {
  const items = [['Custom Development', 'Built for your idea'], ['Source Code Ownership', 'Handed over to you'], ['Transparent Pricing', 'No hidden surprises'], ['Post-Launch Bug Support', 'Fixes after launch']];
  return (
    <section className="mvp-trust"><div className="mvp-wrap mvp-trust-grid">
      {items.map(([t, s]) => <div key={t}><span className="mvp-tick"><Check /></span><div><strong>{t}</strong><small>{s}</small></div></div>)}
    </div></section>
  );
}

export function Compare() {
  const bad = ['High initial investment', 'Long development cycles', 'Unnecessary features', 'Higher financial risk', 'Delayed market validation'];
  const good = ['Affordable starting price', 'Focused development', 'Essential features first', 'Reduced initial investment', 'Earlier user feedback'];
  return (
    <section className="mvp-section"><div className="mvp-wrap">
      <h2 className="mvp-h2 mvp-center">Stop Spending Thousands Before Validating Your Idea.</h2>
      <div className="mvp-compare">
        <div className="mvp-card mvp-bad"><h3>Traditional Development</h3><ul>{bad.map(b => <li key={b}><span><Cross /></span>{b}</li>)}</ul></div>
        <div className="mvp-card mvp-good"><h3>Our MVP Approach</h3><ul>{good.map(b => <li key={b}><span><Check /></span>{b}</li>)}</ul></div>
      </div>
    </div></section>
  );
}

export function Included() {
  return (
    <section className="mvp-section mvp-soft" id="included"><div className="mvp-wrap">
      <span className="mvp-eyebrow mvp-center-block">What you get for $999</span>
      <h2 className="mvp-h2 mvp-center">Everything You Need to Build Your First MVP</h2>
      <div className="mvp-inc-grid">
        {INCLUDED.map(([t, d], i) => <div className="mvp-card mvp-inc" key={t}><span className="mvp-num">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></div>)}
      </div>
    </div></section>
  );
}

export function ExamplesSection() {
  return (
    <section className="mvp-section" id="examples"><div className="mvp-wrap">
      <span className="mvp-eyebrow mvp-center-block">Types of MVPs we can build</span>
      <h2 className="mvp-h2 mvp-center">Whatever Your Startup Idea, Let&apos;s Build It.</h2>
      <p className="mvp-sub mvp-center">Tap any example to see the included features and estimated timeline.</p>
      <Examples />
    </div></section>
  );
}

export function Process() {
  return (
    <section className="mvp-section mvp-soft" id="process"><div className="mvp-wrap">
      <span className="mvp-eyebrow mvp-center-block">Our development process</span>
      <h2 className="mvp-h2 mvp-center">From Idea to MVP in 5 Simple Steps</h2>
      <ol className="mvp-steps">
        {STEPS.map(([t, d], i) => <li key={t}><span className="mvp-step-n">STEP {String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></li>)}
      </ol>
    </div></section>
  );
}

export function Portfolio() {
  return (
    <section className="mvp-section" id="portfolio"><div className="mvp-wrap">
      <span className="mvp-eyebrow mvp-center-block">Portfolio showcase</span>
      <h2 className="mvp-h2 mvp-center">Real Projects. Real Development.</h2>
      <div className="mvp-port-grid">
        {PORTFOLIO.map(p => (
          <article className="mvp-port" key={p.title}>
            <div className="mvp-port-visual"><Laptop variant={p.variant} title={p.title} /><div className="mvp-port-phone"><Phone variant={p.variant} title="Your App" /></div></div>
            <h3>{p.title}</h3><p className="mvp-muted">{p.sub}</p>
            <p className="mvp-ph">[Placeholder preview. Replace with the real project screenshot, live link and verified description.]</p>
          </article>
        ))}
      </div>
    </div></section>
  );
}

export function Stack() {
  return (
    <section className="mvp-section mvp-soft"><div className="mvp-wrap">
      <span className="mvp-eyebrow mvp-center-block">Technology stack</span>
      <h2 className="mvp-h2 mvp-center">Built With Modern, Reliable Technologies</h2>
      <ul className="mvp-stack">{STACK.map(s => <li key={s}><span aria-hidden="true">{s[0]}</span>{s}</li>)}</ul>
    </div></section>
  );
}

export function Pricing() {
  return (
    <section className="mvp-section" id="plans"><div className="mvp-wrap">
      <span className="mvp-eyebrow mvp-center-block">Pricing packages</span>
      <h2 className="mvp-h2 mvp-center">Start Small. Scale When You&apos;re Ready.</h2>
      <div className="mvp-price-grid">
        {PACKAGES.map(p => (
          <div className={`mvp-card mvp-price${p.featured ? ' feat' : ''}`} key={p.name}>
            {p.featured && <span className="mvp-badge">The $999 offer</span>}
            <h3>{p.name}</h3><small>Starting at</small><div className="mvp-amt">{p.price}</div><p className="mvp-muted">{p.best}</p>
            <ul>{p.items.map(i => <li key={i}><span><Check /></span>{i}</li>)}</ul>
            <a href="#start" className={`mvp-btn ${p.featured ? 'mvp-btn-red' : 'mvp-btn-line'} mvp-block`} data-cta={`pricing-${p.name}`}>Discuss Your Project</a>
          </div>
        ))}
      </div>
      <p className="mvp-note">Hosting, paid APIs, third-party subscriptions and additional features are quoted separately.</p>
    </div></section>
  );
}

export function Why() {
  return (
    <section className="mvp-section mvp-dark"><div className="mvp-wrap mvp-why">
      <div><span className="mvp-eyebrow mvp-eyebrow-light">Why choose Web Design Spectrum?</span><h2 className="mvp-h2">Your Development Partner, Not Just a Development Agency.</h2></div>
      <ul>{WHY.map(w => <li key={w}><span><Check /></span>{w}</li>)}</ul>
    </div></section>
  );
}

const REVIEWS = [
  ['He delivered exactly what I wanted and more.', 'Kevin S.', 'Logo, website & business cards', 'KS', 'Mar 2025'],
  ['A lot better than the first time. Site looks great.', 'Dawn A.', 'Website', 'DA', 'Sep 2026'],
  ['Jack has been top notch on listening to my desires for my company.', 'Kurt P.', 'Logo & branding', 'KP', 'Mar 2025'],
] as const;

export function Testimonials() {
  return (
    <section className="mvp-section mvp-soft"><div className="mvp-wrap">
      <span className="mvp-eyebrow mvp-center-block">Client testimonials</span>
      <h2 className="mvp-h2 mvp-center">Trusted by Businesses and Entrepreneurs</h2>
      <div className="mvp-rev-grid">
        {REVIEWS.map(([q, n, c, i, d]) => (
          <figure className="mvp-card mvp-rev" key={n}>
            <div className="mvp-stars" role="img" aria-label="Rated 5 out of 5">★★★★★</div>
            <blockquote>&ldquo;{q}&rdquo;</blockquote>
            <figcaption><span className="mvp-av" aria-hidden="true">{i}</span><div><strong>{n}</strong><small>{c}</small></div></figcaption>
            <a href="https://www.trustpilot.com/review/webdesignspectrum.com?stars=5" target="_blank" rel="noopener">Verified on Trustpilot · {d} ↗</a>
          </figure>
        ))}
      </div>
    </div></section>
  );
}

export function Faq() {
  return (
    <section className="mvp-section" id="faq"><div className="mvp-wrap mvp-narrow">
      <span className="mvp-eyebrow mvp-center-block">Frequently asked questions</span>
      <h2 className="mvp-h2 mvp-center">Questions Founders Ask Us</h2>
      <div className="mvp-faq">{FAQS.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
    </div></section>
  );
}

export function FinalCta() {
  return (
    <section className="mvp-final" id="start"><div className="mvp-wrap mvp-final-grid">
      <div>
        <h2>Your Startup Idea Deserves to Be Built.</h2>
        <p>Tell us what you want to build. Our team will help you define the right MVP scope, estimated cost and development timeline.</p>
        <ul className="mvp-final-points"><li><span><Check /></span>Reply from a project manager within 12 hours</li><li><span><Check /></span>Clear scope, cost and timeline</li><li><span><Check /></span>No obligation</li></ul>
        <p className="mvp-final-call">Prefer to talk? <a href="tel:+13072183240" data-cta="final-phone">(307) 218-3240</a></p>
      </div>
      <div className="mvp-form-card"><LeadForm /></div>
    </div></section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mvp-footer"><div className="mvp-wrap">
      <div className="mvp-foot-grid">
        <div><img src="/brand/logo-white.png" alt="Web Design Spectrum" width="800" height="103" className="mvp-logo" /><p>Affordable MVP development and web design for startups and small businesses across the US.</p></div>
        <div><h4>Quick Links</h4><ul><li><a href="#included">What&apos;s Included</a></li><li><a href="#examples">MVP Examples</a></li><li><a href="#process">Our Process</a></li><li><a href="#plans">Pricing</a></li><li><a href="#faq">FAQ</a></li></ul></div>
        <div><h4>Development Services</h4><ul><li><a href="/web-application-development">Web Applications</a></li><li><a href="/seo-friendly-web-design">SEO-Friendly Web Design</a></li><li><a href="/ecommerce-web-development">Ecommerce Development</a></li><li><a href="/logo-and-branding">Logo &amp; Branding</a></li></ul></div>
        <div><h4>Contact</h4><ul><li><a href="tel:+13072183240">(307) 218-3240</a></li><li><a href="mailto:info@webdesignspectrum.com">info@webdesignspectrum.com</a></li><li><a href="/contact">Contact page</a></li><li><a href="https://www.trustpilot.com/review/webdesignspectrum.com" target="_blank" rel="noopener">Trustpilot</a></li></ul></div>
      </div>
      <div className="mvp-foot-bar"><span>© {year} Web Design Spectrum. All rights reserved.</span><span><a href="/privacy-policy">Privacy Policy</a> · <a href="/terms-and-conditions">Terms &amp; Conditions</a></span></div>
    </div></footer>
  );
}

export function StickyCta() {
  return <div className="mvp-sticky"><a href="#start" className="mvp-btn mvp-btn-red mvp-block" data-cta="sticky">Discuss Your Idea →</a></div>;
}
