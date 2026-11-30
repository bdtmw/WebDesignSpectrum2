const CITIES = ['Cheyenne', 'Casper', 'Laramie', 'Gillette', 'Rock Springs', 'Sheridan', 'Jackson', 'Cody', 'Riverton', 'Evanston', 'Green River', 'Rawlins'];

export default function Cities() {
  return (
<section className="section bg-soft" id="cities">
  <div className="container">
    <div className="head-center">
      <span className="label">Where we work</span>
      <h2 className="section-title">Serving businesses across Wyoming</h2>
      <p>We work remotely with clients statewide, with the same fixed prices in every town.</p>
    </div>
    <div className="chips">
      {CITIES.map(c => <a className="chip" key={c} href="#quote">{c}</a>)}
    </div>
  </div>
</section>
  );
}
