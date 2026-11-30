
export default function Pricing() {
  return (
    <>
<section className="section gridlines" id="pricing" style={{textAlign:"center"}}>
  <span className="pricing-dots" aria-hidden="true"></span>
  <div className="container">
    <div className="head-center reveal" style={{marginBottom:"40px"}}>
      <span className="label">Pricing</span>
      <h2 className="section-title">Affordable small business website packages</h2>
      <p>Fixed prices, no hidden fees. You own your domain, content and site.</p>
    </div>
    <div className="toggle" role="tablist" aria-label="Package type">
      <button className="active" data-panel="web" role="tab" aria-selected="true">Website Design</button>
      <button data-panel="cms" role="tab" aria-selected="false">CMS &amp; Ecommerce</button>
      <button data-panel="seo" role="tab" aria-selected="false">SEO</button>
    </div>
    <div className="plans price-panel active" id="panel-web">
      <div className="plan">
        <div className="plan-top"><h3>Starter</h3></div>
        <p className="for">For new businesses that need a professional presence.</p>
        <div className="price">$299<small> one-time</small></div>
        <ul>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Up to 3 pages</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Custom responsive web design</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Mobile &amp; tablet friendly</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Contact form</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Social media links</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>1 round of revisions</li>
        </ul>
        <a href="#quote" className="btn btn-line" data-plan="p1">Choose Starter</a>
      </div>
      <div className="plan pop">
        <div className="plan-top"><h3>Business</h3><span className="badge">Recommended</span></div>
        <p className="for">For growing businesses that want more pages and polish.</p>
        <div className="price">$399<small> one-time</small></div>
        <ul>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Everything in Starter</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Up to 7 pages</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Custom UI design</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Additional contact/inquiry forms</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Image gallery</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Basic animations &amp; hover effects</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Enhanced performance optimization</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>3 rounds of revisions</li>
        </ul>
        <a href="#quote" className="btn btn-pink" data-plan="p1">Choose Business</a>
      </div>
      <div className="plan">
        <div className="plan-top"><h3>Premium</h3></div>
        <p className="for">For businesses that want a premium, interactive site.</p>
        <div className="price">$599<small> one-time</small></div>
        <ul>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Everything in Business</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Up to 12 pages</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Premium custom design</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Advanced UI/UX enhancements</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Interactive sections</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Advanced forms</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Cross-browser compatibility testing</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Priority support during development</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>5 rounds of revisions</li>
        </ul>
        <a href="#quote" className="btn btn-line" data-plan="p1">Choose Premium</a>
      </div>
    </div>
    <div className="plans price-panel" id="panel-cms">
      <div className="plan">
        <div className="plan-top"><h3>Starter CMS</h3></div>
        <p className="for">A site you can edit yourself, set up and secured.</p>
        <div className="price">$299<small> one-time</small></div>
        <ul>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>CMS installation &amp; setup</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Theme configuration</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Up to 5 pages</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Contact form setup</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Basic plugin installation</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Mobile responsive configuration</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Basic security setup</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Speed optimization</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>1 round of revisions</li>
        </ul>
        <a href="#quote" className="btn btn-line" data-plan="p1">Choose Starter CMS</a>
      </div>
      <div className="plan pop">
        <div className="plan-top"><h3>Business CMS</h3><span className="badge">Recommended</span></div>
        <p className="for">Custom theme, blog and SEO plugin configured.</p>
        <div className="price">$599<small> one-time</small></div>
        <ul>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Everything in Starter CMS</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Up to 10 pages</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Custom theme customization</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Blog setup</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>User-friendly admin dashboard</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Essential plugin configuration</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Backup &amp; security setup</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Basic SEO plugin configuration</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Performance optimization</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>3 rounds of revisions</li>
        </ul>
        <a href="#quote" className="btn btn-pink" data-plan="p1">Choose Business CMS</a>
      </div>
      <div className="plan">
        <div className="plan-top"><h3>Premium CMS</h3></div>
        <p className="for">Online store, bookings or memberships built in.</p>
        <div className="price">$999<small> one-time</small></div>
        <ul>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Everything in Business CMS</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Up to 20 pages</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Fully customized CMS</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>E-commerce integration</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Payment gateway integration</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Booking or appointment system</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Membership or user registration</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Advanced forms &amp; dynamic content</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Advanced security &amp; performance optimization</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>5 rounds of revisions</li>
        </ul>
        <a href="#quote" className="btn btn-line" data-plan="p3">Choose Premium CMS</a>
      </div>
    </div>
    <div className="plans price-panel" id="panel-seo">
      <div className="plan">
        <div className="plan-top"><h3>Starter SEO</h3></div>
        <p className="for">The essentials to get found on Google.</p>
        <div className="price">$199<small> /month</small></div>
        <ul>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Website SEO audit</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Keyword research (up to 10 keywords)</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>On-page SEO optimization</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Meta titles &amp; descriptions</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Image optimization</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>XML sitemap &amp; robots.txt review</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Google Search Console setup</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Monthly performance report</li>
        </ul>
        <a href="#quote" className="btn btn-line" data-plan="p4">Choose Starter SEO</a>
      </div>
      <div className="plan pop">
        <div className="plan-top"><h3>Business SEO</h3><span className="badge">Recommended</span></div>
        <p className="for">Local SEO and link building to outrank competitors.</p>
        <div className="price">$499<small> /month</small></div>
        <ul>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Everything in Starter SEO</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Keyword research (up to 30 keywords)</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Technical SEO optimization</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Internal linking strategy</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Content optimization</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Local SEO</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Competitor analysis</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Basic link building</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Monthly SEO strategy updates</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Detailed monthly reporting</li>
        </ul>
        <a href="#quote" className="btn btn-pink" data-plan="p4">Choose Business SEO</a>
      </div>
      <div className="plan">
        <div className="plan-top"><h3>Premium SEO</h3></div>
        <p className="for">Content, links and ongoing strategy at scale.</p>
        <div className="price">$999<small> /month</small></div>
        <ul>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Everything in Business SEO</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Keyword research (up to 50 keywords)</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Advanced technical SEO</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>SEO strategy &amp; competitor monitoring</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>High-quality link building</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>SEO-optimized blog writing</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>SEO for service &amp; product pages</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Content strategy &amp; on-page optimization</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Priority support</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Ongoing SEO consultation</li>
        </ul>
        <a href="#quote" className="btn btn-line" data-plan="p4">Choose Premium SEO</a>
      </div>
    </div>

    <div className="combo reveal">
      <div className="combo-copy">
        <span className="combo-tag">All-in-one Combo Package</span>
        <h3>Website, branding, video &amp; SEO in one bundle</h3>
        <p>Ultimate value for start-ups and brands. No monthly or hidden fees.</p>
        <div className="combo-price"><span className="was">$10,200</span><strong>$5,999</strong></div>
        <div className="hero-ctas"><a href="#quote" className="btn btn-pink" data-plan="p1">Order the Combo</a><a href="/packages" className="btn btn-line">See full package list</a></div>
      </div>
      <ul className="combo-list"><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Unlimited pages, 100% custom design</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>CMS with booking &amp; online payments</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Logo design with unlimited concepts</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Stationery &amp; social media page designs</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>60-second 2D explainer video</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>3 months of SEO (10 keywords)</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>12 months free domain &amp; hosting, up to 5 email IDs</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>Dedicated project manager &amp; 100% ownership rights</li></ul>
    </div>

    <p className="guarantee reveal">Need a web app, logo or something custom? Web apps from <strong>$999</strong>, logos from <strong>$29</strong>. <a href="/packages">See all packages</a> or <a href="#quote">get a custom quote</a>.</p>
  </div>
</section>
    </>
  );
}
