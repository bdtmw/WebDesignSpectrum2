import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import { siteNav } from '@/lib/nav';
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

const nav = siteNav('/');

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
      <Reviews from="#ffffff" to="var(--navy)" />
      <Pricing />
      <Faq />
      <Quote />
    </PageShell>
  );
}
