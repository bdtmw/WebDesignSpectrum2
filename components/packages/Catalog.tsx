import { COMBO_BUNDLE, PACKAGE_TABS } from '@/lib/packages';

const Tick = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>;
const Arrow = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>;

export default function Catalog() {
  return (
<section className="section" id="catalog">
  <div className="container">
    <div className="head-center">
      <span className="label">All packages</span>
      <h2 className="section-title">Pick a package and get started</h2>
      <p>Fixed prices with no hidden fees. Choose a category, compare what is included, then request your quote.</p>
    </div>
    <div className="pk-tabs-wrap">
      <div className="toggle pk-toggle" role="tablist" aria-label="Package category">
        {PACKAGE_TABS.map((t, i) => (
          <button key={t.id} className={i === 0 ? 'active' : ''} data-panel={t.id} role="tab" aria-selected={i === 0}>{t.label}</button>
        ))}
      </div>
    </div>
    {PACKAGE_TABS.map((t, i) => (
      <div key={t.id} id={`panel-${t.id}`} className={`price-panel pk-panel${i === 0 ? ' active' : ''}`} role="tabpanel" aria-label={t.title}>
        <div className="pk-intro"><h3>{t.title}</h3><p>{t.blurb}</p></div>
        <div className={`plans pk-plans${t.plans.length > 3 ? ' pk-six' : ''}`}>
          {t.plans.map((p) => (
            <div className={`plan${p.popular ? ' pop' : ''}`} key={p.name}>
              <div className="plan-top"><h3>{p.name}</h3>{p.popular && <span className="badge">Popular</span>}</div>
              <div className="price">{p.price}{p.per && <small> {p.per}</small>}</div>
              <ul>{p.features.map((f) => <li key={f}><Tick />{f}</li>)}</ul>
              <a href="#quote" className={`btn ${p.popular ? 'btn-pink' : 'btn-line'}`} data-cta={`package-${t.id}`}>Get Started <Arrow /></a>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
</section>
  );
}

export function ComboBundle() {
  const b = COMBO_BUNDLE;
  return (
<section className="section navy-band" id="bundle">
  <div className="container">
    <div className="head-center">
      <span className="label">Best value</span>
      <h2 className="section-title">{b.name}</h2>
      <p>{b.tagline}. Website, logo, stationery, video and SEO in one package.</p>
    </div>
    <div className="bundle">
      <div className="bundle-price reveal">
        <span className="bundle-tag">Limited time offer</span>
        <div className="bundle-was">{b.was}</div>
        <div className="bundle-now">{b.price}</div>
        <p>One-time price. No monthly or hidden fees.</p>
        <a href="#quote" className="btn btn-pink" data-cta="package-bundle">Order Now <Arrow /></a>
        <a href="tel:+13072183240" className="bundle-call">Want to discuss? Call (307) 218-3240</a>
      </div>
      <div className="bundle-list reveal">
        {b.groups.map((g) => (
          <div className="bundle-group" key={g.title}>
            <h4>{g.title}</h4>
            <ul>{g.items.map((it) => <li key={it}><Tick />{it}</li>)}</ul>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>
  );
}
