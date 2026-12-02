import { PACKAGE_TABS } from '@/lib/packages';

const Tick = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>;


export default function Pricing() {
  return (
    <>
<section className="section gridlines" id="pricing" style={{textAlign:"center"}}>
  <span className="pricing-dots" aria-hidden="true"></span>
  <div className="container">
    <div className="head-center reveal" style={{marginBottom:"40px"}}>
      <span className="label">Pricing</span>
      <h2 className="section-title">Affordable packages for every project</h2>
      <p>Fixed prices, no hidden fees. You own your domain, content and site.</p>
    </div>
    <div className="toggle pk-toggle" role="tablist" aria-label="Package type">
      {PACKAGE_TABS.map((t, i) => (
        <button key={t.id} className={i === 0 ? 'active' : ''} data-panel={t.id} role="tab" aria-selected={i === 0}>{t.label}</button>
      ))}
    </div>
    {PACKAGE_TABS.map((t, i) => (
      <div key={t.id} id={`panel-${t.id}`} className={`plans price-panel${t.plans.length > 3 ? ' pk-six' : ''}${i === 0 ? ' active' : ''}`} role="tabpanel" aria-label={t.title}>
        {t.plans.map((p) => (
          <div className={`plan${p.popular ? ' pop' : ''}`} key={p.name}>
            <div className="plan-top"><h3>{p.name}</h3>{p.popular && <span className="badge">Recommended</span>}</div>
            <p className="for">{t.blurb}</p>
            <div className="price">{p.price}{p.per ? <small> {p.per}</small> : <small> one-time</small>}</div>
            <ul>{p.features.map((f) => <li key={f}><Tick />{f}</li>)}</ul>
            <a href="#quote" className={`btn ${p.popular ? 'btn-pink' : 'btn-line'}`} data-cta={`package-${t.id}`}>Choose {p.name}</a>
          </div>
        ))}
      </div>
    ))}

    <div className="combo reveal">
      <div className="combo-copy">
        <span className="combo-tag">All-in-one Combo Package</span>
        <h3>Website, branding, video &amp; SEO in one bundle</h3>
        <p>Ultimate value for start-ups and brands. No monthly or hidden fees.</p>
        <div className="combo-price"><span className="was">$10,200</span><strong>$5,999</strong></div>
        <div className="hero-ctas"><a href="#quote" className="btn btn-pink" data-plan="p1">Order the Combo</a><a href="#quote" className="btn btn-line">Ask about the Combo</a></div>
      </div>
      <ul className="combo-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Unlimited pages, 100% custom design</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>CMS with booking &amp; online payments</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Logo design with unlimited concepts</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Stationery &amp; social media page designs</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>60-second 2D explainer video</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>3 months of SEO (10 keywords)</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>12 months free domain &amp; hosting, up to 5 email IDs</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Dedicated project manager &amp; 100% ownership rights</li></ul>
    </div>

    <p className="guarantee reveal">Every package is a fixed price. Prices shown are starting prices for each category. <a href="#quote">get a custom quote</a> for anything not listed.</p>
  </div>
</section>
    </>
  );
}
