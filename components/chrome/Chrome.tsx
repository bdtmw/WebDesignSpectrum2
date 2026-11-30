export function PlaceholderBanner() {
  return (
    <>
<div className="ph-banner" role="note">
  <span>Draft: <span className="ph">highlighted text</span> = placeholders to replace with real data before launch.</span>
  <button type="button" id="togglePh">Hide highlights</button>
</div>
    </>
  );
}

export function Curtain() {
  return (
    <>
<div className="curtain" aria-hidden="true"><div className="curtain-mask"><span className="logo"><small>web design</small>spectrum<span className="dot"></span></span></div></div>
<div className="cursor" aria-hidden="true"><span>VIEW</span></div>
    </>
  );
}

export function MobileBar() {
  return (
    <>
<div className="mobile-bar">
  <a href="tel:+13072183240" className="btn btn-line" data-cta="mobile-call">Call</a>
  <a href="#quote" className="btn btn-pink" data-cta="mobile-quote">Free Quote</a>
</div>
    </>
  );
}
