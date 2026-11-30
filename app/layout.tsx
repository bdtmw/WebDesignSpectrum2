import type { Metadata, Viewport } from 'next';
import { Syne, Poppins } from 'next/font/google';
import './globals.css';
import SiteEffects from '@/components/SiteEffects';
import { PlaceholderBanner, Curtain, MobileBar } from '@/components/chrome/Chrome';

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

/** Decide motion mode before first paint: GSAP intro hides a few hero elements until it runs.
 *  Failsafe: if the motion bundle hasn't started within 4s, show the static page. */
const motionMode = `(function(){var r=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;r.classList.add(rm?'no-gsap':'gsap-on');setTimeout(function(){if(!window.__wdsMotionReady&&r.classList.contains('gsap-on')){r.classList.remove('gsap-on');r.classList.add('no-gsap');}},4000);})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionMode }} />
      </head>
      <body>
        <PlaceholderBanner />
        <Curtain />
        {children}
        <MobileBar />
        <SiteEffects />
      </body>
    </html>
  );
}
