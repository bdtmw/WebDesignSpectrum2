export default function Intro() {
  return (
<section className="section" id="why">
  <div className="container">
    <span className="label">Why local matters</span>
    <div className="about-grid" style={{marginTop:"28px"}}>
      <div><h2 className="section-title" style={{marginTop:"0"}}>A website built for how Wyoming customers search</h2></div>
      <div className="reveal">
        <p className="statement" id="statement">Most Wyoming customers look you up on their phone before they call, visit or book. <span className="fade">We build fast, mobile-first websites with local SEO built in, so you show up for searches in your town and county and make it easy to get in touch.</span></p>
        <p className="def-note">Whether you run a ranch, a lodge, a trade business or a shop, your site should work as hard as you do.</p>
      </div>
    </div>
    <div className="divider"></div>
    <div className="stats" id="stats">
      <div className="stat"><div><div className="num">Local</div><div className="cap">Found in your town</div></div><div><hr /><h3>Local SEO built in</h3><p>City pages, Google Business Profile alignment and local schema.</p></div></div>
      <div className="stat"><div><div className="num">Fast</div><div className="cap">Quick on any connection</div></div><div><hr /><h3>Light, mobile-first pages</h3><p>Optimised for phones and slower rural networks.</p></div></div>
      <div className="stat"><div><div className="num">Fixed</div><div className="cap">Clear, upfront pricing</div></div><div><hr /><h3>No surprises</h3><p>You know the price before we start, with no hidden fees.</p></div></div>
      <div className="stat"><div><div className="num">100%</div><div className="cap">Yours to keep</div></div><div><hr /><h3>No lock-in</h3><p>Your domain, content and analytics stay yours.</p></div></div>
    </div>
  </div>
</section>
  );
}
