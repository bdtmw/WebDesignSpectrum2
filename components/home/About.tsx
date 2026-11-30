import Image from 'next/image';

export default function About() {
  return (
    <>
<section className="section" id="about">
  <div className="container">
    <span className="label">About us</span>
    <div className="about-grid" style={{marginTop:"28px"}}>
      <div className="media about reveal shot ai"><Image src="https://d8j0ntlcm91z4.cloudfront.net/user_3MM3efaG8zNIsb72HxEL8XBqw9E/hf_20261129_225204_c89a2794-ada5-431c-81ba-57bef557c0b8.png" alt="Web designer's desk with a laptop showing a website wireframe, sketches and colour swatches" width={2752} height={1536} sizes="(max-width: 1100px) 100vw, 40vw" /></div>
      <div className="reveal">
        <p className="statement" id="statement">We build affordable, AI-ready websites that help small businesses get found, look established and win more customers. <span className="fade">No templates, no jargon, no hidden fees, just a site that works as hard as you do.</span></p>
        <a href="#quote" className="btn btn-pink">Talk to us <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></a>
      </div>
    </div>
    <div className="divider"></div>
    <div className="stats" id="stats">
      <div className="stat">
        <div><div className="num ph">[250]+</div><div className="cap">Websites launched</div></div>
        <div><hr /><h3>Found on Google</h3><p>SEO-friendly design: speed, structure and schema built in from day one.</p></div>
      </div>
      <div className="stat">
        <div><div className="num ph">[120]+</div><div className="cap">Happy small businesses</div></div>
        <div><hr /><h3>Built to convert</h3><p>Clear offers and one-tap calling turn visitors into leads.</p></div>
      </div>
      <div className="stat">
        <div><div className="num ph">[14]</div><div className="cap">Days average launch</div></div>
        <div><hr /><h3>Fast, no surprises</h3><p>Fixed price and a clear timeline before we start.</p></div>
      </div>
      <div className="stat">
        <div><div className="num">100%</div><div className="cap">Ownership of your site</div></div>
        <div><hr /><h3>Yours to own</h3><p>Your domain, content and site. No platform lock-in.</p></div>
      </div>
    </div>
  </div>
</section>
    </>
  );
}
