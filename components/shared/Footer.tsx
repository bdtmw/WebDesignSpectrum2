
export default function Footer({ from = '#ffffff' }: { from?: string }) {
  return (
    <>
<footer className="footer red-section">
<div className="wave top" aria-hidden="true" style={{"--wave-to":from} as React.CSSProperties}><svg viewBox="0 0 1440 160" preserveAspectRatio="none"><path className="w1" d="M-200,90 C80,150 380,30 720,78 C1060,126 1260,36 1640,72 L1640,160 L-200,160 Z" /><path className="w2" d="M-200,118 C160,64 480,152 820,108 C1120,70 1320,132 1640,98 L1640,160 L-200,160 Z" /><path className="w3" d="M-200,140 C200,108 520,162 800,134 C1080,106 1280,154 1640,126 L1640,160 L-200,160 Z" /></svg></div>
<svg className="deco deco-rings" style={{left:"-180px",top:"60px",width:"520px"}} viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1.5"><circle cx="200" cy="200" r="70" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="170" /><circle cx="200" cy="200" r="198" strokeDasharray="4 10" /></g></svg>
<svg className="deco deco-dots" style={{right:"5%",top:"190px",width:"150px"}} viewBox="0 0 160 160" aria-hidden="true"><defs><pattern id="dots-foot" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="rgba(255,255,255,.28)" /></pattern></defs><rect width="160" height="160" fill="url(#dots-foot)" /></svg>
<div className="deco deco-blob" aria-hidden="true"></div>
  <div className="container">
    <div className="footer-cta">
      <h2>Ready to grow?<br />Let's talk.</h2>
      <a href="#quote" className="btn btn-pink">Get a Free Quote <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></a>
    </div>
    <div className="footer-grid">
      <div>
        <a href="#top" className="logo" aria-label="Web Design Spectrum"><img className="logo-img" src="/brand/logo-white.png" alt="Web Design Spectrum" width="800" height="103" /></a>
        <p>Texas web design agency: affordable, AI-ready websites for small businesses.</p>
        <p><a href="tel:+13072183240">(307) 218-3240</a><br /><a href="mailto:info@webdesignspectrum.com">info@webdesignspectrum.com</a><br />2211 Rayford Rd Ste 111, Spring, TX 77386</p>
      </div>
      <div><h4>Services</h4><ul>
        <li><a href="/wyoming-web-design">Business Websites</a></li>
        <li><a href="/seo-friendly-web-design">SEO-Friendly Web Design</a></li>
        <li><a href="/ecommerce-web-development">Ecommerce Stores</a></li>
        <li><a href="#services">Website Redesign</a></li>
        <li><a href="#services">SEO &amp; AI Search</a></li>
        <li><a href="/logo-and-branding">Logo &amp; Branding</a></li>
        <li><a href="/mvp-development">MVP Development</a></li>
        <li><a href="/ai-receptionist">AI Receptionist</a></li>
        <li><a href="/web-application-development">Web &amp; Mobile Apps</a></li>
      </ul></div>
      <div><h4>Company</h4><ul>
        <li><a href="/about-us">About Us</a></li>
        <li><a href="/portfolio">Portfolio</a></li>
        <li><a href="/pricing">Pricing</a></li>
        <li><a href="/blog">Blog</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul></div>
      <div><h4>Local &amp; Legal</h4><ul>
        <li><a href="/wyoming-web-design">Web Design in Wyoming</a></li>
        <li><a href="/privacy-policy">Privacy Policy</a></li>
        <li><a href="/terms-and-conditions">Terms &amp; Conditions</a></li>
      </ul></div>
    </div>
  </div>
  <div className="container footer-bottom"><span>© <span id="year">2026</span> Web Design Spectrum. All rights reserved.</span><span>Small business web design company</span></div>
</footer>
    </>
  );
}
