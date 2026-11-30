import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import ThankYouTracker from '@/components/mvp/ThankYouTracker';
import MetaPixel from '@/components/mvp/MetaPixel';

export const metadata: Metadata = {
  title: 'Thank You | Web Design Spectrum',
  robots: { index: false, follow: false },
  alternates: { canonical: '/mvp-development/thank-you' },
};

const CALENDLY = process.env.NEXT_PUBLIC_CALENDLY_URL;
const nav = [{ href: '/mvp-development', label: 'MVP Development' }];

export default function ThankYouPage() {
  return (
    <PageShell nav={nav} cta={{ label: 'Call (307) 218-3240', href: 'tel:+13072183240' }} hideContact>
      <section className="section thanks" id="thanks">
        <div className="container">
          <div className="head-center">
            <span className="thanks-tick" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span>
            <h1 className="section-title">Thanks, we&apos;ve got your idea!</h1>
            <p>A project manager will review your details and reply within 12 hours with the right MVP scope, estimated cost and timeline.</p>
          </div>
          <div className="info-cards">
            <div className="info-card"><h3>1. We review your idea</h3><p>We check your requirements against our packages.</p></div>
            <div className="info-card"><h3>2. We reply within 12 hours</h3><p>By email or WhatsApp with next steps.</p></div>
            <div className="info-card"><h3>3. Scope &amp; quote</h3><p>You get a clear scope, cost and timeline.</p></div>
          </div>
          <div className="center" style={{marginTop:"48px"}}>
            {CALENDLY
              ? <a className="btn btn-pink" href={CALENDLY} target="_blank" rel="noopener">Book Your Free Consultation Call</a>
              : <a className="btn btn-pink" href="tel:+13072183240">Call (307) 218-3240</a>}
            <p style={{marginTop:"20px"}}><a href="/mvp-development" style={{textDecoration:"underline"}}>← Back to MVP Development</a></p>
          </div>
        </div>
      </section>
      <MetaPixel />
      <ThankYouTracker />
    </PageShell>
  );
}
