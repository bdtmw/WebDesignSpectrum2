import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import JsonLd from '@/components/JsonLd';
import { contactSchema } from '@/lib/schema';
import Hero from '@/components/contact/Hero';
import Channels from '@/components/contact/Channels';
import Faq from '@/components/contact/Faq';
import Quote from '@/components/shared/Quote';

export const metadata: Metadata = {
  title: 'Contact Web Design Spectrum | Free Website Quote',
  description:
    'Contact Web Design Spectrum for a free website quote. Call (307) 218-3240 or send a message and a project manager will reply within 12 hours.',
  alternates: { canonical: '/contact' },
  openGraph: { url: '/contact', title: 'Contact Web Design Spectrum' },
};

const nav = [
  { href: '/#services', label: 'Services', children: [{ href: '/seo-friendly-web-design', label: 'SEO-Friendly Web Design' }, { href: '/wyoming-web-design', label: 'Web Design in Wyoming' }, { href: '/mvp-development', label: 'MVP Development' }] },
  { href: '#reach', label: 'Get in touch' },
  { href: '#quote', label: 'Free quote' },
  { href: '#faq', label: 'FAQ' },
];

export default function ContactPage() {
  return (
    <PageShell nav={nav}>
      <JsonLd data={contactSchema} />
      <Hero />
      <Channels />
      <Quote />
      <Faq />
    </PageShell>
  );
}
