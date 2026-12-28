'use client';

import { useState } from 'react';

const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export default function LeadForm() {
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');
  const [errs, setErrs] = useState<Record<string, boolean>>({});

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) || '').trim();
    const bad = { name: v('name').length < 2, email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email')) };
    setErrs(bad); setErr('');
    if (bad.name || bad.email) return;
    setBusy(true);
    try {
      const res = await fetch('/api/lead', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project: 'Holiday Sale', name: v('name'), email: v('email'), phone: v('phone'), company: v('company'),
          message: `Plan: ${v('plan')}\n\n${v('message')}`,
          turnstile: d.get('cf-turnstile-response') || '',
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j.ok) throw new Error(j.error || 'Something went wrong. Please call (307) 218-3240.');
      setDone(true);
    } catch (x) {
      setErr(x instanceof Error ? x.message : 'Something went wrong. Please call (307) 218-3240.');
    }
    setBusy(false);
  }

  if (done) {
    return (
      <div className="mvp-form" role="status">
        <h3 className="form-title">Thanks, your offer request is in!</h3>
        <p className="hint">A project manager will reply within 12 hours.</p>
      </div>
    );
  }

  return (
    <form className="mvp-form" onSubmit={submit} noValidate>
      <h3 className="form-title">Claim Your Holiday Deal</h3>
      <p className="hint">We reply within 12 hours. No obligation.</p>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <div className={`field${errs.name ? ' error' : ''}`}><label htmlFor="hs-name">Full Name</label><input id="hs-name" name="name" type="text" autoComplete="name" required /><div className="err">Please enter your name.</div></div>
      <div className="row2">
        <div className={`field${errs.email ? ' error' : ''}`}><label htmlFor="hs-email">Email Address</label><input id="hs-email" name="email" type="email" autoComplete="email" inputMode="email" required /><div className="err">Please enter a valid email.</div></div>
        <div className="field"><label htmlFor="hs-phone">Phone / WhatsApp</label><input id="hs-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" /></div>
      </div>
      <div className="field"><label htmlFor="hs-plan">Plan</label><select id="hs-plan" name="plan" defaultValue="Yearly $499"><option>Monthly $49</option><option>Yearly $499</option></select></div>
      <div className="field"><label htmlFor="hs-msg">About Your Business</label><textarea id="hs-msg" name="message" placeholder="What does your business do?" /></div>
      {TURNSTILE_KEY && <><script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer /><div className="cf-turnstile" data-sitekey={TURNSTILE_KEY} style={{ marginBottom: '16px' }} /></>}
      <div className="actions"><button type="submit" className="btn btn-pink grow" disabled={busy}>{busy ? 'Sending…' : 'Claim Offer'}</button></div>
      {err && <p className="form-error" role="alert" style={{ display: 'block' }}>{err}</p>}
    </form>
  );
}
