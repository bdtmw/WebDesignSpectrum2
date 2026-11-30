const PH = (t: string) => <span className="ph">{t}</span>;

export default function Channels() {
  return (
<section className="section" id="reach">
  <div className="container">
    <div className="head-center">
      <span className="label">Get in touch</span>
      <h2 className="section-title">Choose the way that suits you</h2>
      <p>We answer every message personally.</p>
    </div>
    <div className="info-cards">
      <a className="info-card reveal" href="tel:+13072183240" data-cta="contact-phone">
        <span className="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg></span>
        <h3>Call us</h3><p>Talk to a project manager about your goals.</p><strong>(307) 218-3240</strong>
      </a>
      <a className="info-card reveal" href="mailto:info@webdesignspectrum.com" data-cta="contact-email">
        <span className="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg></span>
        <h3>Email us</h3><p>Send details and we'll reply within 12 hours.</p><strong>info@webdesignspectrum.com</strong>
      </a>
      <div className="info-card reveal">
        <span className="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg></span>
        <h3>Visit us</h3><p>{PH('[One verified address]')}</p><strong>{PH('[Mon–Fri, 9am–6pm MT]')}</strong>
      </div>
    </div>
  </div>
</section>
  );
}
