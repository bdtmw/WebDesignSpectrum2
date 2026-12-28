import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import { siteNav } from '@/lib/nav';
import Reviews from '@/components/shared/Reviews';
import PortfolioFilter from '@/components/portfolio/PortfolioFilter';

export const metadata: Metadata = {
  title: 'Web Design Portfolio | Web Design Spectrum',
  description: 'Websites, online stores and web applications designed and built by Web Design Spectrum for small businesses.',
  alternates: { canonical: '/portfolio' },
  openGraph: { url: '/portfolio', title: 'Web Design Portfolio' },
};

const nav = siteNav('/', { work: '#work' });

export default function PortfolioPage() {
  return (
    <PageShell nav={nav}>
      <section className="section portfolio-page" id="work">
        <div className="container">
          <div className="head-center">
            <span className="label">Our portfolio</span>
            <h1 className="section-title">Websites We&apos;ve Designed &amp; Built</h1>
            <p>Business websites, online stores and web applications for our clients.</p>
          </div>
          <PortfolioFilter />
        </div>
      </section>
      <Reviews label="Client testimonials" lead="Trusted by businesses" muted="and entrepreneurs." />
      <section className="section bg-soft" id="quote" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title">Want a Website Like These?</h2>
          <div className="hero-ctas" style={{ justifyContent: 'center', marginTop: '28px' }}>
            <a href="/contact" className="btn btn-pink">Get a Free Quote</a>
            <a href="tel:+13072183240" className="btn btn-dark">Call (307) 218-3240</a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
