import type { Metadata, Viewport } from 'next';
import { Syne, Poppins } from 'next/font/google';
import './globals.css';

const syne = Syne({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-syne', display: 'swap' });
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-poppins', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://webdesignspectrum.com'),
  title: {
    default: 'Web Design Spectrum | SEO-Friendly Small Business Web Design',
    template: '%s',
  },
  description:
    'SEO-friendly web design for small businesses: affordable, custom websites built to rank on Google and in AI search. Get a free quote from Web Design Spectrum.',
  openGraph: { type: 'website', siteName: 'Web Design Spectrum', locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#A31621' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${poppins.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
