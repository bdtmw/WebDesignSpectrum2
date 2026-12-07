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
  title: 'Houston Web Design Agency | Small Business Web Design',
  description:
    'Houston web design agency for small businesses. Affordable, custom, SEO-friendly websites built to rank on Google and in AI search. Get a free quote today.',
  alternates: { canonical: '/' },
  openGraph: { url: '/', title: 'Houston Web Design Agency | Small Business Web Design', description: 'Affordable, SEO-friendly small business web design in Houston, TX. Get a free quote from Web Design Spectrum.' },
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
