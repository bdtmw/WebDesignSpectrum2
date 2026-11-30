'use client';

import { useEffect, useRef, useState } from 'react';
import { EXAMPLES, type Example } from './data';
import { MockScreen } from './MockUI';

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
      <div className="mvp-ex-grid">
        {list.map(ex => (
          <button type="button" className="mvp-ex" key={ex.title} onClick={() => setOpen(ex)} aria-haspopup="dialog">
            <div className="mvp-ex-img"><MockScreen variant={ex.variant} title={ex.title} /></div>
            <h3>{ex.title}</h3>
            <p>{ex.desc}</p>
            <span className="mvp-link">View details →</span>
          </button>
        ))}
      </div>
      <div className="mvp-center">
        <button type="button" className="mvp-btn mvp-btn-line" onClick={() => setAll(a => !a)} aria-expanded={all}>
          {all ? 'Show fewer examples' : `Explore All ${EXAMPLES.length} MVP Examples`}
        </button>
      </div>

      <dialog ref={dlg} className="mvp-dialog" onClose={() => setOpen(null)} onClick={e => { if (e.target === dlg.current) setOpen(null); }} aria-labelledby="mvp-dlg-title">
        {open && (
          <div className="mvp-dialog-body">
            <button type="button" className="mvp-dialog-x" onClick={() => setOpen(null)} aria-label="Close">×</button>
            <div className="mvp-dialog-img"><MockScreen variant={open.variant} title={open.title} /></div>
            <div>
              <h3 id="mvp-dlg-title">{open.title}</h3>
              <p className="mvp-muted">{open.desc}</p>
              <h4>Included features</h4>
              <ul className="mvp-ticks">{open.features.map(f => <li key={f}>{f}</li>)}</ul>
              <p className="mvp-timeline"><strong>Estimated timeline:</strong> {open.timeline}</p>
              <button type="button" className="mvp-btn mvp-btn-red" onClick={() => choose(open)}>Discuss this MVP →</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
