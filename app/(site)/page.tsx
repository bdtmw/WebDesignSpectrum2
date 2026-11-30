import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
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
  title: 'Web Design Spectrum | SEO-Friendly Small Business Web Design',
  description:
    'SEO-friendly web design for small businesses: affordable, custom websites built to rank on Google and in AI search. Get a free quote from Web Design Spectrum.',
  alternates: { canonical: '/' },
  openGraph: { url: '/', title: 'Web Design Spectrum | SEO-Friendly Small Business Web Design' },
};

const nav = [
  { href: '#services', label: 'Services', children: [{ href: '/seo-friendly-web-design', label: 'SEO-Friendly Web Design' }, { href: '/wyoming-web-design', label: 'Web Design in Wyoming' }, { href: '/mvp-development', label: 'MVP Development' }] },
  { href: '#work', label: 'Portfolio' },
  { href: '#process', label: 'Process' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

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
