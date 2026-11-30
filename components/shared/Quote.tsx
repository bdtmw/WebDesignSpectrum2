
export default function Quote() {
  return (
    <>
<section className="section" id="quote">
  <div className="container contact-grid">
    <div className="reveal contact-card red-section">
<svg className="deco deco-rings" style={{right:"-180px",bottom:"-160px",width:"420px"}} viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1.5"><circle cx="200" cy="200" r="70" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="170" /><circle cx="200" cy="200" r="198" strokeDasharray="4 10" /></g></svg>
<svg className="deco deco-dots" style={{right:"28px",top:"28px",width:"110px"}} viewBox="0 0 160 160" aria-hidden="true"><defs><pattern id="dots-con" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="rgba(255,255,255,.28)" /></pattern></defs><rect width="160" height="160" fill="url(#dots-con)" /></svg>
<div className="deco deco-blob" aria-hidden="true"></div>
      <span className="label">Free quote</span>
      <h2 className="section-title">Let's build a website that brings you customers</h2>
      <ul className="promise" style={{marginTop:"32px"}}>
        <li><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span>Reply from a project manager within 12 hours</li>
        <li><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span>Free homepage mockup before you commit</li>
        <li><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span>Fixed price, no hidden fees</li>
      </ul>
      <div className="contact-info">
        <div><h4>Phone</h4><a href="tel:+13072183240" data-cta="quote-phone">(307) 218-3240</a></div>
        <div><h4>Email</h4><a href="mailto:info@webdesignspectrum.com">info@webdesignspectrum.com</a></div>
        <div><h4>Location</h4><span className="ph">[One verified address]</span></div>
        <div><h4>Hours</h4><span className="ph">[Mon–Fri, 9am–6pm MT]</span></div>
      </div>
      <div className="mini-review">
        <div className="t-stars" aria-label="5 out of 5" style={{gap:"4px"}}><svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg><svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" /></svg></div>
        <p>&ldquo;Everything was fantastic!&rdquo;</p>
        <span>Skyler C. · Logo design · <a href="https://www.trustpilot.com/review/webdesignspectrum.com?stars=5" target="_blank" rel="noopener" style={{textDecoration:"underline"}}>Trustpilot, Mar 2025</a></span>
      </div>
    </div>

    <div className="form-panel reveal">
      <form id="quoteForm" noValidate>
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
        <div className="progress" id="progress"><span id="stepLabel">Step 1 of 2</span><div className="bar"><span id="progressBar"></span></div></div>

        <fieldset className="form-step active" data-step="1">
          <legend>What do you need?</legend>
          <p className="hint">Pick the closest match. You can add details next.</p>
          <div className="options" role="radiogroup" aria-label="Project type">
            <div className="option"><input type="radio" name="project" id="p1" value="New website" /><label htmlFor="p1">New website<small>Business or service site</small></label></div>
            <div className="option"><input type="radio" name="project" id="p2" value="Redesign" /><label htmlFor="p2">Redesign<small>Improve an existing site</small></label></div>
            <div className="option"><input type="radio" name="project" id="p3" value="Online store" /><label htmlFor="p3">Online store<small>Shopify / WooCommerce</small></label></div>
            <div className="option"><input type="radio" name="project" id="p4" value="SEO / AI search" /><label htmlFor="p4">SEO / AI search<small>Get found online</small></label></div>
          </div>
          <div className="err" id="projectErr" style={{margin:"-10px 0 16px"}}>Please choose a project type.</div>
          <div className="field">
            <label htmlFor="budget">Budget range</label>
            <select id="budget" name="budget">
              <option value="">Not sure yet</option>
              <option>Under $1,000</option>
              <option>$1,000 – $2,500</option>
              <option>$2,500 – $5,000</option>
              <option>$5,000+</option>
            </select>
          </div>
          <div className="actions"><button type="button" className="btn btn-pink grow" id="next">Continue <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></button></div>
        </fieldset>

        <fieldset className="form-step" data-step="2">
          <legend>Where should we send your quote?</legend>
          <p className="hint">We reply within 12 hours. No spam, ever.</p>
          <div className="field" id="f-name"><label htmlFor="name">Name</label><input id="name" name="name" type="text" autoComplete="name" required /><div className="err">Please enter your name.</div></div>
          <div className="row2">
            <div className="field" id="f-email"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" inputMode="email" required /><div className="err">Please enter a valid email.</div></div>
            <div className="field"><label htmlFor="phone">Phone <span className="opt">(optional)</span></label><input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" /></div>
          </div>
          <div className="field"><label htmlFor="msg">Message <span className="opt">(optional)</span></label><textarea id="msg" name="message" placeholder="Your current website, deadline, ideas…"></textarea></div>
          <label className="consent"><input type="checkbox" name="sms" /> I agree to receive text messages about my enquiry. Msg &amp; data rates may apply. Reply STOP to opt out. See our <a href="/privacy-policy">privacy policy</a>.</label>
          <div className="actions">
            <button type="button" className="btn btn-line" id="back">Back</button>
            <button type="submit" className="btn btn-pink grow">Get My Free Quote <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></button>
          </div>
        </fieldset>

        <p id="formError" className="form-error" role="alert"></p>
        <div className="success" id="success" role="status" aria-live="polite">
          <div className="ok"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg></div>
          <h3>Thanks, we've got it!</h3>
          <p>Our project manager will reply within 12 hours. Need it faster? Call <a href="tel:+13072183240" style={{textDecoration:"underline"}}>(307) 218-3240</a>.</p>
        </div>
        <div className="reassure" id="reassure"><span>✓ Reply within 12 hours</span><span>✓ No obligation</span><span>✓ Free mockup</span></div>
      </form>
    </div>
  </div>
</section>
    </>
  );
}
