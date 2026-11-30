export type ScrollStep = { n: string; title: string; text: string; when?: string; img: string; alt: string };

/** Pinned "one step per scroll" section (animated by lib/site-motion.js via .pscroll / .pstep / .pimg). */
export default function StepsScroll({ id = 'process', tint = '', dark = false, label, title, intro, steps }: { id?: string; tint?: string; dark?: boolean; label: string; title: string; intro: string; steps: ScrollStep[] }) {
  return (
    <section className={`section${tint ? ' ' + tint : ''}${dark ? ' navy-band' : ''}`} id={id}>
      <div className="container">
        <div className="head-center">
          <span className="label">{label}</span>
          <h2 className="section-title">{title}</h2>
          <p>{intro}</p>
        </div>
        <div className="pscroll">
          <div className="pscroll-text">
            <div className="pprogress" aria-hidden="true"><span className="pbar"></span></div>
            <div className="pdots" aria-hidden="true">{steps.map(s => <span className="pdot" key={s.n}>{s.n}</span>)}</div>
            <div className="pstack">
              {steps.map(s => (
                <div className="pstep" key={s.n}>
                  <div className="n">{s.n}</div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  {s.when && <span className="when">{s.when}</span>}
                  {/* shown only in the stacked (mobile / no-motion) layout */}
                  <img className="pstep-img" src={s.img} alt={s.alt} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
          <div className="pscroll-media" aria-hidden="true">
            {steps.map(s => (
              <img className="pimg" key={s.n} src={s.img} alt="" loading="lazy" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
