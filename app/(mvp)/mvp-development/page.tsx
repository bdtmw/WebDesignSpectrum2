import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { mvpSchema } from '@/lib/schema';
import { Header, Hero, Trust, Compare, Included, ExamplesSection, Process, Portfolio, Stack, Pricing, Why, Testimonials, Faq, FinalCta, Footer, StickyCta } from '@/components/mvp/Sections';

export const metadata: Metadata = {
  title: 'MVP Development Starting at $999 | Web Design Spectrum',
  description:
    'Build your startup MVP from $999. Custom development, source code ownership and an estimated 2–3 week delivery. Discuss your idea with Web Design Spectrum.',
  alternates: { canonical: '/mvp-development' },
  openGraph: { url: '/mvp-development', title: 'Build Your Startup MVP Starting at $999' },
};

export default function MvpDevelopmentPage() {
  return (
    <>
      <JsonLd data={mvpSchema} />
      <Header />
      <main id="top">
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
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
