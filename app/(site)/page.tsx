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
  title: 'Texas Web Design Agency | Web Design Spectrum',
  description:
    'Web Design Spectrum is a Texas web design agency for small businesses, near Houston. Affordable, SEO-friendly websites that rank on Google. Get a free quote.',
  alternates: { canonical: '/' },
  openGraph: { url: '/', title: 'Texas Web Design Agency | Web Design Spectrum', description: 'Affordable, SEO-friendly small business web design in Texas from Web Design Spectrum. Get a free quote.' },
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
