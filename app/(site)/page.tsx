import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import { siteNav } from '@/lib/nav';
import JsonLd from '@/components/JsonLd';
import { homeSchema } from '@/lib/schema';
import Hero from '@/components/home/Hero';
import About from '@/components/home/About';
import Services from '@/components/home/Services';
import Portfolio from '@/components/home/Portfolio';
import Process from '@/components/home/Process';
import Industries from '@/components/home/Industries';
import Faq from '@/components/home/Faq';
import Marquee from '@/components/shared/Marquee';
import Reviews from '@/components/shared/Reviews';
import Pricing from '@/components/shared/Pricing';
import Quote from '@/components/shared/Quote';

export const metadata: Metadata = {
  title: 'Texas Web Design Agency | Small Business Web Design',
  description:
    'Texas web design agency for small businesses, based near Houston. Affordable, custom, SEO-friendly websites built to rank on Google and AI search. Get a free quote.',
  alternates: { canonical: '/' },
  openGraph: { url: '/', title: 'Texas Web Design Agency | Small Business Web Design', description: 'Affordable, SEO-friendly small business web design in Texas. Get a free quote from Web Design Spectrum.' },
};

const nav = siteNav('');

export default function HomePage() {
  return (
    <PageShell nav={nav}>
      <JsonLd data={homeSchema} />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Portfolio />
      <Reviews />
      <Process />
      <Pricing />
      <Industries />
      <Faq />
      <Quote />
    </PageShell>
  );
}
