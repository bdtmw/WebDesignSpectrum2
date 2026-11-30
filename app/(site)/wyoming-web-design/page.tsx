import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import JsonLd from '@/components/JsonLd';
import { wyomingSchema } from '@/lib/schema';
import Hero from '@/components/wyoming/Hero';
import Intro from '@/components/wyoming/Intro';
import Cities from '@/components/wyoming/Cities';
import Industries from '@/components/wyoming/Industries';
import Process from '@/components/home/Process';
import Faq from '@/components/wyoming/Faq';
import Marquee from '@/components/shared/Marquee';
import Reviews from '@/components/shared/Reviews';
import Pricing from '@/components/shared/Pricing';
import Quote from '@/components/shared/Quote';

export const metadata: Metadata = {
  title: 'Web Design in Wyoming | Affordable Small Business Websites',
  description:
    'Affordable, SEO-friendly web design for Wyoming small businesses in Cheyenne, Casper, Laramie, Jackson and statewide. Fixed prices and a free mockup. Get a quote.',
  alternates: { canonical: '/wyoming-web-design' },
  openGraph: { url: '/wyoming-web-design', title: 'Web Design in Wyoming' },
};

const nav = [
  { href: '/#services', label: 'Services', children: [{ href: '/seo-friendly-web-design', label: 'SEO-Friendly Web Design' }, { href: '/wyoming-web-design', label: 'Web Design in Wyoming' }, { href: '/mvp-development', label: 'MVP Development' }] },
  { href: '#why', label: 'Why local' },
  { href: '#cities', label: 'Where we work' },
  { href: '#process', label: 'Process' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

export default function WyomingWebDesignPage() {
  return (
    <PageShell nav={nav}>
      <JsonLd data={wyomingSchema} />
      <Hero />
      <Marquee />
      <Intro />
      <Cities />
      <Industries />
      <Process />
      <Reviews />
      <Pricing />
      <Faq />
      <Quote />
    </PageShell>
  );
}
