import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import JsonLd from '@/components/JsonLd';
import Catalog, { ComboBundle } from '@/components/packages/Catalog';
import Reviews from '@/components/shared/Reviews';
import Quote from '@/components/shared/Quote';
import Marquee from '@/components/shared/Marquee';
import { siteNav } from '@/lib/nav';
import { packagesSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Web Design Packages & Pricing | Web Design Spectrum',
  description:
    'Compare website design, CMS, web app, mobile app, logo, SEO and combo packages from Web Design Spectrum. Fixed prices from $29 with no hidden fees. Get a free quote.',
  alternates: { canonical: '/packages' },
  openGraph: { url: '/packages', title: 'Web Design Packages & Pricing' },
};

const nav = siteNav('/', { pricing: '#catalog', work: '/#work', process: '/#process', faq: '/#faq' });

export default function PackagesPage() {
  return (
    <PageShell nav={nav}>
      <JsonLd data={packagesSchema} />
      <section className="hero gridlines red-section">
        <svg className="deco deco-rings" style={{right:"-140px",top:"-60px",width:"560px"}} viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1.5"><circle cx="200" cy="200" r="70" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="170" /><circle cx="200" cy="200" r="198" strokeDasharray="4 10" /></g></svg>
        <div className="deco deco-blob" aria-hidden="true"></div>
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Packages</span></nav>
          <span className="pill">Packages &amp; Pricing</span>
          <h1><span>Simple, fixed prices</span><span className="indent">for every <span className="accent">project</span></span></h1>
          <div className="hero-row">
            <div className="media big seo-card">
              <div className="seo-card-head"><span className="dotrow" aria-hidden="true"><i></i><i></i><i></i></span><span>Starting prices</span></div>
              <ul className="pk-from">
                <li><span>Logo design</span><strong>$29</strong></li>
                <li><span>Marketing collateral</span><strong>$99</strong></li>
                <li><span>Website design</span><strong>$299</strong></li>
                <li><span>Web apps</span><strong>$999</strong></li>
                <li><span>SEO</span><strong>$199<small>/mo</small></strong></li>
              </ul>
            </div>
            <div className="hero-side">
              <p>Compare our website, app, logo, SEO and branding packages in one place. Every package has a fixed price, and you own your domain, content and designs.</p>
              <p className="sub">Not sure which one fits? Tell us about your project and we will recommend a package.</p>
              <div className="hero-ctas">
                <a href="#catalog" className="btn btn-pink" data-cta="hero">Compare Packages <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></a>
                <a href="#quote" className="btn btn-line">Get a Free Quote</a>
              </div>
            </div>
          </div>
        </div>
        <div className="wave" aria-hidden="true" style={{"--wave-to":"#ffffff"} as React.CSSProperties}><svg viewBox="0 0 1440 160" preserveAspectRatio="none"><path className="w1" d="M-200,90 C80,150 380,30 720,78 C1060,126 1260,36 1640,72 L1640,160 L-200,160 Z" /><path className="w2" d="M-200,118 C160,64 480,152 820,108 C1120,70 1320,132 1640,98 L1640,160 L-200,160 Z" /><path className="w3" d="M-200,140 C200,108 520,162 800,134 C1080,106 1280,154 1640,126 L1640,160 L-200,160 Z" /></svg></div>
      </section>
      <Marquee />
      <Catalog />
      <ComboBundle />
      <Reviews from="var(--navy)" to="#ffffff" />
      <Quote />
    </PageShell>
  );
}
