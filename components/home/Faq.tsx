export const homeFaqs = [
  {
    q: 'Do you offer web design in Texas?',
    a: 'Yes. Web Design Spectrum is a Texas web design agency based in Spring, TX, near Houston. We design and build websites for small businesses across Texas, including Houston and Spring, and we also work with clients across the US. We handle everything by phone, email and video call.',
  },
  {
    q: 'How much does small business web design cost in Texas?',
    a: 'Our small business web design packages start at $299 for a Starter site (up to 3 pages), $399 for Business and $599 for Premium. Online stores start at $999 with our Premium CMS package. Every package has a fixed price, so you know the cost before we start.',
    link: { href: '/pricing', label: 'See pricing for what each includes' },
  },
  {
    q: 'How long does it take to build a website?',
    a: "Most small business websites launch in 2–3 weeks. Ecommerce stores and custom apps take longer; you'll get a timeline with your quote.",
  },
  {
    q: 'Will my website show up on Google and in AI search like ChatGPT?',
    a: 'Every site is SEO-friendly by design, with on-page SEO, fast load times, schema markup and clear content structure, so Google, AI Overviews and tools like ChatGPT can understand and recommend your business. We also set up local SEO so customers across Texas, including Houston, can find you.',
  },
  {
    q: 'Is a custom website better than Wix or an AI website builder?',
    a: 'Builders are fine to start. A custom site gives you a design that matches your brand, better speed and SEO, and a layout built to win leads. You also own it outright with no platform lock-in.',
  },
  {
    q: 'Do you offer website maintenance after launch?',
    a: 'Yes. Ongoing SEO plans start at $199/month, and we can quote updates and support for your site. Just ask when you get your quote.',
  },
];

export default function Faq() {
  return (
<section className="section bg-soft" id="faq" style={{paddingTop:"0"}}>
  <div className="container">
    <div className="head-center">
      <span className="label">FAQ</span>
      <h2 className="section-title">Texas small business web design FAQs</h2>
    </div>
    <div className="faq">
      {homeFaqs.map((f, i) => (
        <details className="reveal" key={f.q} open={i === 0}>
          <summary>{f.q}<span className="x" aria-hidden="true"></span></summary>
          <p>{f.a}{f.link && <> <a href={f.link.href} style={{textDecoration:"underline"}}>{f.link.label}</a>.</>}</p>
        </details>
      ))}
    </div>
  </div>
</section>
  );
}
