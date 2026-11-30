const ITEMS = [
  ['Tourism & Outfitters', 'Lodges, guides and tour operators who need online bookings and great photos.'],
  ['Ranches & Agriculture', 'Ranch brands, farm stands and equipment suppliers with a clear online presence.'],
  ['Trades & Energy Services', 'Contractors and service companies that want calls from local searches.'],
  ['Real Estate', 'Agents and brokers showcasing listings and local expertise.'],
  ['Restaurants & Retail', 'Cafes, shops and boutiques that drive foot traffic and online orders.'],
  ['Health & Professional Services', 'Clinics, law and accounting firms that need trust and easy contact.'],
];

export default function Industries() {
  return (
<section className="section" id="industries">
  <div className="container">
    <div className="head-center">
      <span className="label">Industries</span>
      <h2 className="section-title">Websites for Wyoming's small businesses</h2>
    </div>
    <div className="info-cards cols3">
      {ITEMS.map(([t, d]) => (
        <div className="info-card reveal" key={t}><h3>{t}</h3><p>{d}</p></div>
      ))}
    </div>
  </div>
</section>
  );
}
