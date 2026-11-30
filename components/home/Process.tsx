/* Illustrations live in public/images/process/ (brand navy + crimson). Swap any for a real screenshot. */
const STEPS = [
  { n: '01', title: 'Free strategy call', text: 'We learn your business and goals, then send a fixed quote.', when: '[Day 1]', img: '/images/process/01-strategy-call.svg', alt: 'Strategy call planning a new website' },
  { n: '02', title: 'Design mockup', text: 'See your homepage before we build. Revise until you love it.', when: '[Days 2–5]', img: '/images/process/02-design-mockup.svg', alt: 'Homepage design mockup on a laptop' },
  { n: '03', title: 'Build & review', text: 'We build, write SEO-ready copy and test every device.', when: '[Days 6–12]', img: '/images/process/03-build-review.svg', alt: 'Website being built and reviewed' },
  { n: '04', title: 'Launch & support', text: 'We go live, connect Google tools and support you after.', when: '[Day 14]', img: '/images/process/04-launch-support.svg', alt: 'Finished website live on a laptop' },
];

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <div className="head-center">
          <span className="label">How it works</span>
          <h2 className="section-title">From first call to launch in four steps</h2>
          <p>No jargon, no surprises. You&apos;ll always know what happens next.</p>
        </div>
        <div className="pscroll">
          <div className="pscroll-text">
            <div className="pprogress" aria-hidden="true"><span className="pbar"></span></div>
            <div className="pstack">
              {STEPS.map(s => (
                <div className="pstep" key={s.n}>
                  <div className="n">{s.n}</div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="when ph">{s.when}</span>
                  {/* shown only in the stacked (mobile / no-motion) layout */}
                  <img className="pstep-img" src={s.img} alt={s.alt} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
          <div className="pscroll-media" aria-hidden="true">
            {STEPS.map(s => (
              <img className="pimg" key={s.n} src={s.img} alt="" loading="lazy" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
