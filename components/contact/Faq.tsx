export const contactFaqs = [
  { q: 'How fast will you reply?', a: 'A project manager replies within 12 hours on business days, usually much sooner.' },
  { q: 'Do I have to pay for a quote or mockup?', a: 'No. The quote and the free homepage mockup cost nothing, and there is no obligation to continue.' },
  { q: 'What should I include in my message?', a: 'The type of business you run, what you want the site to do and any sites you like. A rough budget helps us quote accurately, but it is optional.' },
  { q: 'Can we talk by phone instead?', a: 'Yes. Call (307) 218-3240 and we will walk through your project and give you a fixed price.' },
];

export default function Faq() {
  return (
<section className="section bg-soft" id="faq">
  <div className="container">
    <div className="head-center"><span className="label">FAQ</span><h2 className="section-title">Before you get in touch</h2></div>
    <div className="faq">
      {contactFaqs.map((f, i) => (
        <details className="reveal" key={f.q} open={i === 0}><summary>{f.q}<span className="x" aria-hidden="true"></span></summary><p>{f.a}</p></details>
      ))}
    </div>
  </div>
</section>
  );
}
