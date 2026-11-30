'use client';

import { useEffect, useRef, useState } from 'react';
import { EXAMPLES, type Example } from './data';

export default function Examples() {
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<Example | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dlg.current; if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const choose = (ex: Example) => {
    window.dispatchEvent(new CustomEvent('mvp:select', { detail: { title: ex.title, build: ex.build } }));
    setOpen(null);
    document.getElementById('start')?.scrollIntoView({ behavior: 'smooth' });
  };

  const list = all ? EXAMPLES : EXAMPLES.slice(0, 6);
  return (
    <>
      <div className="ex-grid">
        {list.map(ex => (
          <button type="button" className="ex reveal" key={ex.title} onClick={() => setOpen(ex)} aria-haspopup="dialog">
            <div className="ex-img"><img src={ex.img} alt={`${ex.title} application preview`} width="1100" height="733" loading="lazy" /></div>
            <h3>{ex.title}</h3>
            <p>{ex.desc}</p>
            <span className="ex-link">View details →</span>
          </button>
        ))}
      </div>
      <div className="center" style={{marginTop:"48px"}}>
        <button type="button" className="btn btn-line" onClick={() => setAll(a => !a)} aria-expanded={all}>
          {all ? 'Show fewer examples' : `Explore All ${EXAMPLES.length} MVP Examples`}
        </button>
      </div>

      <dialog ref={dlg} className="mvp-dialog" onClose={() => setOpen(null)} onClick={e => { if (e.target === dlg.current) setOpen(null); }} aria-labelledby="mvp-dlg-title">
        {open && (
          <div className="mvp-dialog-body">
            <button type="button" className="mvp-dialog-x" onClick={() => setOpen(null)} aria-label="Close">×</button>
            <div className="mvp-dialog-img"><img src={open.img} alt={`${open.title} application preview`} width="1100" height="733" /></div>
            <div>
              <h3 id="mvp-dlg-title">{open.title}</h3>
              <p className="dlg-sub">{open.desc}</p>
              <h4>Included features</h4>
              <ul className="dlg-ticks">{open.features.map(f => <li key={f}>{f}</li>)}</ul>
              <p className="dlg-time"><strong>Estimated timeline:</strong> {open.timeline}</p>
              <button type="button" className="btn btn-pink" onClick={() => choose(open)}>Discuss this MVP <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
