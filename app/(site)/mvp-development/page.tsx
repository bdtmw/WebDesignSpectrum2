import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import { siteNav } from '@/lib/nav';
import JsonLd from '@/components/JsonLd';
import Reviews from '@/components/shared/Reviews';
import MetaPixel from '@/components/mvp/MetaPixel';
import { mvpSchema } from '@/lib/schema';
import { FAQS } from '@/components/mvp/data';
import { Hero, Trust, Compare, Included, ExamplesSection, Process, Portfolio, Pricing, Why, Faq, FinalCta } from '@/components/mvp/Sections';

export const metadata: Metadata = {
  title: 'MVP Development Starting at $999 | Web Design Spectrum',
  description:
    'Build your startup MVP from $999. Custom development, source code ownership and an estimated 2–3 week delivery. Discuss your idea with Web Design Spectrum.',
  alternates: { canonical: '/mvp-development' },
  openGraph: { url: '/mvp-development', title: 'Build Your Startup MVP Starting at $999' },
};

const nav = siteNav('/', { services: '/#services', work: '#portfolio', process: '#process', pricing: '/#pricing', faq: '#faq' });

export default function MvpDevelopmentPage() {
  return (
    <PageShell nav={nav}>
      <JsonLd data={mvpSchema} />
      <div className="mvp-page">
      <Hero />
      <Trust />
      <Compare />
      <Included />
      <ExamplesSection />
      <Process />
      <Portfolio />
      <Pricing />
      <Why />
      <Reviews label="Client testimonials" title="Trusted by Businesses and Entrepreneurs" from="#ffffff" to="var(--navy)" />
      <Faq faqs={FAQS} />
      <FinalCta />
      </div>
      <MetaPixel />
    </PageShell>
  );
}
