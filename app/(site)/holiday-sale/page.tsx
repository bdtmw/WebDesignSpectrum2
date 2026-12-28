import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import { MVP_PROJECTS } from '@/components/mvp/Sections';
import Reviews from '@/components/shared/Reviews';
import { siteNav } from '@/lib/nav';
import Countdown, { UntilDeadline } from '@/components/offer/Countdown';
import LeadForm from '@/components/offer/LeadForm';

export const metadata: Metadata = {
  title: 'Holiday Sale: Website + Hosting $49/month | Web Design Spectrum',
  description: 'Holiday and New Year sale: a professional business website with hosting for $49 a month or $499 a year. Offer ends January 1.',
  alternates: { canonical: '/holiday-sale' },
  openGraph: { url: '/holiday-sale', title: 'Holiday Sale: Website + Hosting $49/month' },
};

const nav = siteNav('/', { work: '#portfolio', process: '#process', pricing: '#pricing' });

const FEATURES = ['Professional website, up to 5 pages', 'Web hosting included', 'SSL security certificate', 'Mobile & tablet friendly design', 'Contact form', 'Basic on-page SEO'];

const PLANS = [
  { name: 'Monthly', price: '$49', per: '/month', note: 'Pay as you go.', featured: false },
  { name: 'Yearly', price: '$499', per: '/year', note: 'Save $89 compared with paying monthly.', featured: true },
];

const Tick = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>;

export default function HolidaySalePage() {
  return (
    <PageShell nav={nav}>
      <div className="mvp-page">
        <UntilDeadline
          ended={
            <section className="section thanks">
              <div className="container"><div className="head-center">
                <h1 className="section-title">Our Holiday Sale Has Ended</h1>
                <p>Get in touch for current website and hosting pricing.</p>
                <a href="/contact" className="btn btn-pink" style={{ marginTop: '24px' }}>Contact Us</a>
              </div></div>
            </section>
          }
        >
          <section className="hero gridlines red-section sale-hero">
            <div className="deco deco-blob" aria-hidden="true"></div>
            <div className="container">
              <span className="pill">Holiday &amp; New Year Sale</span>
              <h1><span>Your Business Website</span><span className="indent">Just <span className="price-pop">$49</span> a Month</span></h1>
              <p className="sale-lead">A professional website with hosting included. Or pay $499 for the full year.</p>
              <p className="sale-ends">Offer ends January 1</p>
              <Countdown />
              <div className="hero-ctas">
                <a href="#quote" className="btn btn-pink">Claim the Offer</a>
                <a href="#pricing" className="btn btn-line">See Plans</a>
              </div>
            </div>
          </section>

          <section className="section gridlines" id="pricing" style={{ textAlign: 'center' }}>
            <span className="pricing-dots" aria-hidden="true"></span>
            <div className="container">
              <div className="head-center">
                <span className="label">Holiday plans</span>
                <h2 className="section-title">Website + Hosting, One Simple Price</h2>
              </div>
              <div className="plans sale-plans">
                {PLANS.map(p => (
                  <div className={`plan${p.featured ? ' pop' : ''}`} key={p.name}>
                    <div className="plan-top"><h3>{p.name}</h3>{p.featured && <span className="badge">Best value</span>}</div>
                    <p className="for">{p.note}</p>
                    <div className="price">{p.price}<small> {p.per}</small></div>
                    <ul>{FEATURES.map(f => <li key={f}><Tick />{f}</li>)}</ul>
                    <a href="#quote" className={`btn ${p.featured ? 'btn-pink' : 'btn-line'}`}>Choose {p.name}</a>
                  </div>
                ))}
              </div>
              <p className="guarantee">Domain registration, premium plugins and third-party services are not included.</p>
            </div>
          </section>

          <section className="section bg-soft" id="portfolio">
            <div className="container">
              <div className="head-center">
                <span className="label">Our web portfolio</span>
                <h2 className="section-title">Websites We Have Designed</h2>
              </div>
              <div className="projects">
                {MVP_PROJECTS.map(p => (
                  <a href="#quote" className="project pf" key={p.title} style={{ '--c1': p.c1, '--c2': p.c2 } as React.CSSProperties}>
                    <div className="cover">
                      <span className="cover-tag">{p.tag}</span>
                      <div className="frame"><div className="fbar"><i></i><i></i><i></i></div><div className="scr"><img src={`/images/mvp/portfolio/${p.img}.webp`} alt={p.alt} loading="lazy" /></div></div>
                    </div>
                    <div className="ptop"><div><h3>{p.title}</h3><span className="shot-note">{p.note}</span></div></div>
                  </a>
                ))}
              </div>
              <div className="center"><a href="#quote" className="btn btn-dark">Get Yours at the Holiday Price</a></div>
            </div>
          </section>

          <section className="section" id="process">
            <div className="container">
              <div className="head-center">
                <span className="label">How it works</span>
                <h2 className="section-title">Online in 3 Simple Steps</h2>
              </div>
              <div className="info-cards">
                <div className="info-card"><h3>1. Pick your plan</h3><p>Choose monthly or yearly and send us your details.</p></div>
                <div className="info-card"><h3>2. Share your content</h3><p>Tell us about your business, services, logo and photos.</p></div>
                <div className="info-card"><h3>3. We build and host it</h3><p>You review the design, then we put your website live.</p></div>
              </div>
            </div>
          </section>

          <Reviews label="Client testimonials" lead="Trusted by businesses" muted="and entrepreneurs." />

          <section className="section" id="quote">
            <div className="container contact-grid">
              <div className="contact-card red-section">
                <span className="label">Limited time</span>
                <h2 className="section-title">Start the New Year Online.</h2>
                <p style={{ marginTop: '18px' }}>Send your details before the timer runs out to get the holiday price.</p>
                <div className="contact-info">
                  <div><h4>Phone</h4><a href="tel:+13072183240">(307) 218-3240</a></div>
                  <div><h4>Email</h4><a href="mailto:info@webdesignspectrum.com">info@webdesignspectrum.com</a></div>
                </div>
              </div>
              <div className="form-panel"><LeadForm /></div>
            </div>
          </section>
        </UntilDeadline>
      </div>
    </PageShell>
  );
}
