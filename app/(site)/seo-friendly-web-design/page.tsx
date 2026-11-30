import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import JsonLd from '@/components/JsonLd';
import { seoPageSchema } from '@/lib/schema';
import Hero from '@/components/seo/Hero';
import Definition from '@/components/seo/Definition';
import Included from '@/components/seo/Included';
import Compare from '@/components/seo/Compare';
import AuditBand from '@/components/seo/AuditBand';
import Process from '@/components/seo/Process';
import Work from '@/components/seo/Work';
import Faq from '@/components/seo/Faq';
import Marquee from '@/components/shared/Marquee';
import Reviews from '@/components/shared/Reviews';
import Pricing from '@/components/shared/Pricing';
import Quote from '@/components/shared/Quote';

export const metadata: Metadata = {
  title: 'SEO-Friendly Web Design for Small Businesses | Web Design Spectrum',
  description:
    'SEO-friendly web design for small businesses: fast, mobile-first websites with on-page SEO and schema built in, so Google and AI search can find you. Free quote.',
  alternates: { canonical: '/seo-friendly-web-design' },
  openGraph: { url: '/seo-friendly-web-design', title: 'SEO-Friendly Web Design for Small Businesses' },
};

const nav = [
  { href: '/#services', label: 'Services', children: [{ href: '/seo-friendly-web-design', label: 'SEO-Friendly Web Design' }, { href: '/wyoming-web-design', label: 'Web Design in Wyoming' }, { href: '/mvp-development', label: 'MVP Development' }] },
  { href: '#included', label: "What's included" },
  { href: '#compare', label: 'Compare' },
  { href: '#process', label: 'Process' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

export default function SeoFriendlyWebDesignPage() {
  return (
    <PageShell nav={nav}>
      <JsonLd data={seoPageSchema} />
      <Hero />
      <Marquee />
      <Definition />
      <Included />
      <Compare />
      <AuditBand />
      <Process />
      <Work />
      <Reviews />
      <Pricing />
      <Faq />
      <Quote />
    </PageShell>
  );
}
