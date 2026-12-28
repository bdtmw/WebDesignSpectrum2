import { COMPARE, INCLUDED, INDUSTRIES, PACKAGES, STEPS, TRUST, FAQS } from './data';
import LeadForm from './LeadForm';
import StepsScroll from '@/components/shared/StepsScroll';

const Arrow = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>;
const Tick = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>;
const Cross = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>;

export function Hero() {
  return (
    <section className="hero gridlines red-section">
      <div className="deco deco-blob" aria-hidden="true"></div>
      <div className="container">
        <span className="pill">AI Receptionist for Small Businesses</span>
        <h1><span>Never Let a Call</span><span className="indent">Go Unanswered</span></h1>
        <div className="hero-row">
          <div className="ar-call" role="img" aria-label="Example call: the AI receptionist books an appointment for a caller">
            <div className="ar-call-top"><span className="ar-dot"></span>Example call</div>
            <p className="ar-msg ai">Thanks for calling. I&apos;m the virtual receptionist. How can I help?</p>
            <p className="ar-msg you">I&apos;d like to book an appointment for Thursday.</p>
            <p className="ar-msg ai">Sure. I have 10:00 AM or 2:30 PM. Which works for you?</p>
            <p className="ar-msg you">2:30, please.</p>
            <p className="ar-done"><Tick />Appointment booked &middot; summary sent to your team</p>
          </div>
          <div className="hero-side">
            <p>An AI receptionist that answers your phone, books appointments and captures leads, day and night.</p>
            <p className="sub">24/7 Call Answering &bull; Appointment Booking &bull; Human Handover</p>
            <div className="hero-ctas">
              <a href="#quote" className="btn btn-pink" data-cta="hero">Book a Free Consultation <Arrow /></a>
              <a href="#pricing" className="btn btn-line">See Pricing</a>
            </div>
          </div>
        </div>
      </div>
      <div className="wave" aria-hidden="true" style={{ '--wave-to': '#ffffff' } as React.CSSProperties}><svg viewBox="0 0 1440 160" preserveAspectRatio="none"><path className="w1" d="M-200,90 C80,150 380,30 720,78 C1060,126 1260,36 1640,72 L1640,160 L-200,160 Z" /><path className="w2" d="M-200,118 C160,64 480,152 820,108 C1120,70 1320,132 1640,98 L1640,160 L-200,160 Z" /><path className="w3" d="M-200,140 C200,108 520,162 800,134 C1080,106 1280,154 1640,126 L1640,160 L-200,160 Z" /></svg></div>
    </section>
  );
}

export function Trust() {
  return (
    <section className="section" id="trust">
      <div className="container">
        <div className="stats" id="stats">
          {TRUST.map(([n, c, h, p]) => (
            <div className="stat" key={c}><div><div className="num">{n}</div><div className="cap">{c}</div></div><div><hr /><h3>{h}</h3><p>{p}</p></div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Compare() {
  return (
    <section className="section bg-soft" id="compare">
      <div className="container">
        <div className="head-center">
          <span className="label">Why an AI receptionist</span>
          <h2 className="section-title">Every Missed Call Can Be a Missed Customer.</h2>
        </div>
        <div className="vs-wrap reveal">
          <div className="vs-card vs-bad">
            <h3>Without It</h3>
            <ul>{COMPARE.map(([f, a]) => <li key={f}><span className="vs-ic"><Cross /></span><div><small>{f}</small>{a}</div></li>)}</ul>
          </div>
          <span className="vs-badge" aria-hidden="true">VS</span>
          <div className="vs-card vs-good">
            <span className="vs-tag">Recommended</span>
            <h3>With AI Receptionist</h3>
            <ul>{COMPARE.map(([f, , b]) => <li key={f}><span className="vs-ic"><Tick /></span><div><small>{f}</small>{b}</div></li>)}</ul>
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
          <span className="label">What it does</span>
          <h2 className="section-title">Everything Your Front Desk Needs</h2>
        </div>
        <div className="svc">
          {INCLUDED.map(([t, d], i) => (
            <details className="reveal" key={t} open={i === 0}>
              <summary><span className="plus" aria-hidden="true">+</span><h3>{t}</h3></summary>
              <div className="svc-body"><span className="spacer"></span>
                <div><p>{d}</p><a href="#quote" className="btn btn-pink btn-sm">Discuss your setup <Arrow /></a></div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Industries() {
  return (
    <section className="section" id="industries">
      <div className="container">
        <div className="head-center">
          <span className="label">Who it helps</span>
          <h2 className="section-title">Built for Businesses That Live on Phone Calls</h2>
        </div>
        <div className="ar-grid">
          {INDUSTRIES.map(([t, d]) => (
            <div className="why-item reveal" key={t}><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <StepsScroll
      dark
      label="Our setup process"
      title="From First Chat to Live Calls in 5 Steps"
      intro="A clear path from how you answer calls today to a working receptionist."
      steps={STEPS.map(([title, text, img], i) => ({ n: String(i + 1).padStart(2, '0'), title, text, img: `/images/mvp/${img}.webp`, alt: title }))}
    />
  );
}

export function Pricing() {
  return (
    <section className="section gridlines" id="pricing" style={{ textAlign: 'center' }}>
      <span className="pricing-dots" aria-hidden="true"></span>
      <div className="container">
        <div className="head-center reveal">
          <span className="label">Setup packages</span>
          <h2 className="section-title">Start Simple. Add More When You Need It.</h2>
        </div>
        <div className="plans">
          {PACKAGES.map(p => (
            <div className={`plan${p.featured ? ' pop' : ''}`} key={p.name}>
              <div className="plan-top"><h3>{p.name}</h3>{p.featured && <span className="badge">Most popular</span>}</div>
              <p className="for">{p.best}</p>
              <div className="starting">One-time setup from</div>
              <div className="price">{p.price}</div>
              <ul>{p.items.map(item => <li key={item}><Tick />{item}</li>)}</ul>
              <a href="#quote" className={`btn ${p.featured ? 'btn-pink' : 'btn-line'}`} data-cta={`pricing-${p.name}`}>Discuss Your Setup</a>
            </div>
          ))}
        </div>
        <p className="guarantee reveal">Monthly phone number, call minutes, AI usage and third-party subscriptions are billed separately.</p>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="section navy-band" id="faq">
      <div className="container">
        <div className="head-center">
          <span className="label">Frequently asked questions</span>
          <h2 className="section-title">Questions Business Owners Ask Us</h2>
        </div>
        <div className="faq">
          {FAQS.map((f, i) => <details className="reveal" key={f.q} open={i === 0}><summary>{f.q}<span className="x" aria-hidden="true"></span></summary><p>{f.a}</p></details>)}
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
          <div className="deco deco-blob" aria-hidden="true"></div>
          <span className="label">Free consultation</span>
          <h2 className="section-title">Let Your Phone Work While You Do.</h2>
          <p style={{ marginTop: '18px' }}>Tell us how calls reach you today. We will suggest a setup, its cost and a timeline.</p>
          <ul className="promise" style={{ marginTop: '28px' }}>
            <li><span><Tick /></span>Reply from a project manager within 12 hours</li>
            <li><span><Tick /></span>Setup cost and monthly usage explained upfront</li>
            <li><span><Tick /></span>No obligation</li>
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
