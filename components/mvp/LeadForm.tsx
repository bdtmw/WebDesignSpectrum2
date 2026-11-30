'use client';

import { useEffect, useRef, useState } from 'react';
import { BUDGET_OPTIONS, BUILD_OPTIONS, START_OPTIONS } from './data';

const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const cookie = (n: string) => document.cookie.split('; ').find(c => c.startsWith(n + '='))?.split('=')[1] || '';

export default function LeadForm() {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [errs, setErrs] = useState<Record<string, boolean>>({});
  const form = useRef<HTMLFormElement>(null);
  const token = useRef('');

  // "Discuss this MVP" in the examples popup pre-fills the form
  useEffect(() => {
    const on = (e: Event) => {
      const { title, build } = (e as CustomEvent).detail || {};
      const f = form.current; if (!f) return;
      const sel = f.elements.namedItem('build') as HTMLSelectElement;
      if (sel && BUILD_OPTIONS.includes(build)) sel.value = build;
      const idea = f.elements.namedItem('message') as HTMLTextAreaElement;
      if (idea && !idea.value) idea.value = `I'm interested in: ${title}`;
    };
    window.addEventListener('mvp:select', on);
    return () => window.removeEventListener('mvp:select', on);
  }, []);

  // Cloudflare Turnstile (only when a site key is configured)
  useEffect(() => {
    if (!TURNSTILE_KEY) return;
    (window as any).__mvpTs = (t: string) => { token.current = t; };
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js'; s.async = true; s.defer = true;
    document.head.appendChild(s);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget; const d = new FormData(f);
    const v = (k: string) => String(d.get(k) || '').trim();
    const bad = { name: v('name').length < 2, email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email')) };
    setErrs(bad); setErr('');
    if (bad.name || bad.email) return;
    setBusy(true);
    let attribution: Record<string, string> = {};
    try { attribution = JSON.parse(sessionStorage.getItem('mvpAttribution') || '{}'); } catch { /* ignore */ }
    const eventId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    try {
      const res = await fetch('/api/lead', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'mvp-development', name: v('name'), email: v('email'), phone: v('phone'),
          build: v('build'), budget: v('budget'), start: v('start'), message: v('message'), company: v('company'),
          eventId, fbp: cookie('_fbp'), fbc: cookie('_fbc'), pageUrl: location.href, turnstile: token.current, ...attribution,
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j.ok) throw new Error(j.error || 'Something went wrong');
      try { sessionStorage.setItem('mvpLeadEvent', eventId); } catch { /* ignore */ }
      window.location.assign('/mvp-development/thank-you');
    } catch (x) {
      setErr(x instanceof Error ? x.message : 'Something went wrong. Please try again or call (307) 218-3240.');
      setBusy(false);
    }
  }

  return (
    <form ref={form} className="mvp-form" onSubmit={submit} noValidate>
      <h3 className="form-title">Let&apos;s Discuss Your Idea</h3>
      <p className="hint">Free project consultation. We reply within 12 hours.</p>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <div className={`field${errs.name ? ' error' : ''}`}><label htmlFor="mf-name">Full Name</label><input id="mf-name" name="name" type="text" autoComplete="name" required /><div className="err">Please enter your name.</div></div>
      <div className="row2">
        <div className={`field${errs.email ? ' error' : ''}`}><label htmlFor="mf-email">Email Address</label><input id="mf-email" name="email" type="email" autoComplete="email" inputMode="email" required /><div className="err">Please enter a valid email.</div></div>
        <div className="field"><label htmlFor="mf-phone">Phone / WhatsApp</label><input id="mf-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" /></div>
      </div>
      <div className="field"><label htmlFor="mf-build">What do you want to build?</label><select id="mf-build" name="build" defaultValue={BUILD_OPTIONS[0]}>{BUILD_OPTIONS.map(o => <option key={o}>{o}</option>)}</select></div>
      <div className="row2">
        <div className="field"><label htmlFor="mf-budget">Estimated Budget</label><select id="mf-budget" name="budget" defaultValue={BUDGET_OPTIONS[0]}>{BUDGET_OPTIONS.map(o => <option key={o}>{o}</option>)}</select></div>
        <div className="field"><label htmlFor="mf-start">Expected Start Date</label><select id="mf-start" name="start" defaultValue={START_OPTIONS[1]}>{START_OPTIONS.map(o => <option key={o}>{o}</option>)}</select></div>
      </div>
      <div className="field"><label htmlFor="mf-msg">Tell Us About Your Idea</label><textarea id="mf-msg" name="message" placeholder="What problem does it solve and who is it for?" /></div>
      {TURNSTILE_KEY && <div className="cf-turnstile" data-sitekey={TURNSTILE_KEY} data-callback="__mvpTs" style={{marginBottom:"16px"}} />}
      <div className="actions"><button type="submit" className="btn btn-pink grow" disabled={busy}>{busy ? 'Sending…' : 'Get My Free Consultation'} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></button></div>
      {err && <p className="form-error" role="alert" style={{display:"block"}}>{err}</p>}
      <div className="reassure"><span>✓ Reply within 12 hours</span><span>✓ No obligation</span><span>✓ Clear scope &amp; cost</span></div>
    </form>
  );
}
