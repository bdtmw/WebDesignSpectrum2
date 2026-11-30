import type { Metadata } from 'next';
import ThankYouTracker from '@/components/mvp/ThankYouTracker';
import { Header, Footer } from '@/components/mvp/Sections';

export const metadata: Metadata = {
  title: 'Thank You | Web Design Spectrum',
  robots: { index: false, follow: false },
  alternates: { canonical: '/mvp-development/thank-you' },
};

const CALENDLY = process.env.NEXT_PUBLIC_CALENDLY_URL;

export default function ThankYouPage() {
  return (
    <>
      <Header />
      <main className="mvp-thanks">
        <div className="mvp-wrap mvp-narrow mvp-center">
          <span className="mvp-bigtick" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span>
          <h1 className="mvp-h2">Thanks, we&apos;ve got your idea!</h1>
          <p className="mvp-lead">A project manager will review your details and reply within 12 hours with the right MVP scope, estimated cost and timeline.</p>
          <ol className="mvp-next">
            <li><strong>1. We review your idea</strong><span>We check your requirements against our packages.</span></li>
            <li><strong>2. We reply within 12 hours</strong><span>By email or WhatsApp with next steps.</span></li>
            <li><strong>3. Scope &amp; quote</strong><span>You get a clear scope, cost and timeline.</span></li>
          </ol>
          {CALENDLY
            ? <a className="mvp-btn mvp-btn-red" href={CALENDLY} target="_blank" rel="noopener">Book Your Free Consultation Call →</a>
            : <a className="mvp-btn mvp-btn-red" href="tel:+13072183240">Call (307) 218-3240</a>}
          <p className="mvp-fine"><a href="/mvp-development">← Back to MVP Development</a></p>
        </div>
      </main>
      <Footer />
      <ThankYouTracker />
    </>
  );
}
