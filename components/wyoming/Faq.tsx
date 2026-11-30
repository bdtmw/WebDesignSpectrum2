export const wyomingFaqs = [
  { q: 'Do you work with businesses all over Wyoming?', a: 'Yes. We work remotely with businesses in Cheyenne, Casper, Laramie, Jackson and every other Wyoming town, with calls, video and email whenever you need them.' },
  { q: 'How much does a Wyoming business website cost?', a: 'Website packages start at $299 (Starter), $399 (Business) and $599 (Premium). Every project has a fixed price quoted upfront.' },
  { q: 'Will my website show up in local searches?', a: 'We build local SEO into every site, including city and service pages, schema markup and Google Business Profile alignment. Nobody can honestly guarantee rankings, but a solid local foundation gives you the best chance.' },
  { q: 'How long does it take to build my website?', a: 'Most small business websites launch in about two weeks, after a free strategy call and homepage mockup.' },
  { q: 'Can you redesign my existing Wyoming business website?', a: 'Yes. We start with a quick audit, then tell you whether targeted fixes or a full redesign is the better value.' },
];

export default function Faq() {
  return (
<section className="section bg-soft" id="faq">
  <div className="container">
    <div className="head-center"><span className="label">FAQ</span><h2 className="section-title">Wyoming web design FAQs</h2></div>
    <div className="faq">
      {wyomingFaqs.map((f, i) => (
        <details className="reveal" key={f.q} open={i === 0}><summary>{f.q}<span className="x" aria-hidden="true"></span></summary><p>{f.a}</p></details>
      ))}
    </div>
  </div>
</section>
  );
}
