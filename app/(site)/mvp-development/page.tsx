import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import JsonLd from '@/components/JsonLd';
import Reviews from '@/components/shared/Reviews';
import MetaPixel from '@/components/mvp/MetaPixel';
import { mvpSchema } from '@/lib/schema';
import { FAQS } from '@/components/mvp/data';
import { Hero, Trust, Compare, Included, ExamplesSection, Process, Portfolio, Stack, Pricing, Why, Faq, FinalCta } from '@/components/mvp/Sections';

export const metadata: Metadata = {
  title: 'MVP Development Starting at $999 | Web Design Spectrum',
  description:
    'Build your startup MVP from $999. Custom development, source code ownership and an estimated 2–3 week delivery. Discuss your idea with Web Design Spectrum.',
  alternates: { canonical: '/mvp-development' },
  openGraph: { url: '/mvp-development', title: 'Build Your Startup MVP Starting at $999' },
};

const nav = [
  { href: '#included', label: "What's Included" },
  { href: '#examples', label: 'MVP Examples' },
  { href: '#process', label: 'Our Process' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#pricing', label: 'Pricing' },
];

export default function MvpDevelopmentPage() {
  return (
    <PageShell nav={nav} cta={{ label: 'Book a Free Consultation', href: '#quote' }} hideContact>
      <JsonLd data={mvpSchema} />
      <Hero />
      <Trust />
      <Compare />
      <Included />
      <ExamplesSection />
      <Process />
      <Portfolio />
      <Stack />
      <Pricing />
      <Why />
      <Reviews label="Client testimonials" title="Trusted by Businesses and Entrepreneurs" />
      <Faq faqs={FAQS} />
      <FinalCta />
      <MetaPixel />
    </PageShell>
  );
}
