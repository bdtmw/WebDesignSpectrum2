
export default function Compare() {
  return (
    <>
<section className="section" id="compare">
  <div className="container">
    <div className="head-center">
      <span className="label">The difference</span>
      <h2 className="section-title">Template site vs SEO-friendly build</h2>
      <p>Why two sites that look similar can perform very differently in search.</p>
    </div>
    <div className="compare-wrap reveal">
      <table className="compare">
        <thead><tr><th scope="col"><span className="sr">Feature</span></th><th scope="col">Typical template site</th><th scope="col" className="us">Web Design Spectrum</th></tr></thead>
        <tbody>
          <tr><th scope="row">Page speed</th><td className="them">Often slowed by heavy themes and plugins</td><td className="us">Lean code and optimized images</td></tr>
          <tr><th scope="row">Mobile</th><td className="them">Desktop layout squeezed onto phones</td><td className="us">Designed mobile-first</td></tr>
          <tr><th scope="row">Structure</th><td className="them">Everything on one or two pages</td><td className="us">A page for each service and area</td></tr>
          <tr><th scope="row">Headings &amp; meta</th><td className="them">Default or missing</td><td className="us">Written for your keywords</td></tr>
          <tr><th scope="row">Schema markup</th><td className="them">Usually none</td><td className="us">LocalBusiness, Service &amp; FAQ</td></tr>
          <tr><th scope="row">AI search</th><td className="them">Not considered</td><td className="us">Answer-first, structured content</td></tr>
          <tr><th scope="row">Ownership</th><td className="them">Tied to a platform</td><td className="us">You own your domain, content and site</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>
    </>
  );
}
