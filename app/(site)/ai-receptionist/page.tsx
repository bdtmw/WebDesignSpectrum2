import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import { siteNav } from '@/lib/nav';
import JsonLd from '@/components/JsonLd';
import Reviews from '@/components/shared/Reviews';
import { aiReceptionistSchema } from '@/lib/schema';
import { Hero, Trust, Compare, Included, Industries, Process, Pricing, Faq, FinalCta } from '@/components/receptionist/Sections';

export const metadata: Metadata = {
  title: 'AI Receptionist for Small Businesses | Web Design Spectrum',
  description:
    'An AI receptionist that answers calls 24/7, books appointments, captures leads and transfers to your team. Set up around your business by Web Design Spectrum.',
  alternates: { canonical: '/ai-receptionist' },
  openGraph: { url: '/ai-receptionist', title: 'AI Receptionist for Small Businesses' },
};

const nav = siteNav('/', { services: '/#services', process: '#process', pricing: '#pricing', faq: '#faq' });

export default function AiReceptionistPage() {
  return (
    <PageShell nav={nav}>
      <JsonLd data={aiReceptionistSchema} />
      <div className="mvp-page">
        <Hero />
        <Trust />
        <Compare />
        <Included />
        <Industries />
        <Process />
        <Pricing />
        <Reviews label="Client testimonials" lead="Trusted by businesses" muted="and entrepreneurs." />
        <Faq />
        <FinalCta />
      </div>
    </PageShell>
  );
}
