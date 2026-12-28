'use client';

import { useState } from 'react';
import { BUSINESS_OPTIONS, VOLUME_OPTIONS } from './data';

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
          project: 'AI Receptionist', name: v('name'), email: v('email'), phone: v('phone'), company: v('company'),
          message: `Business type: ${v('business')}\nCall volume: ${v('volume')}\n\n${v('message')}`,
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
        <h3 className="form-title">Thanks, we&apos;ve got your request!</h3>
        <p className="hint">A project manager will reply within 12 hours.</p>
      </div>
    );
  }

  return (
    <form className="mvp-form" onSubmit={submit} noValidate>
      <h3 className="form-title">Get Your AI Receptionist</h3>
      <p className="hint">Free consultation. We reply within 12 hours.</p>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <div className={`field${errs.name ? ' error' : ''}`}><label htmlFor="ar-name">Full Name</label><input id="ar-name" name="name" type="text" autoComplete="name" required /><div className="err">Please enter your name.</div></div>
      <div className="row2">
        <div className={`field${errs.email ? ' error' : ''}`}><label htmlFor="ar-email">Email Address</label><input id="ar-email" name="email" type="email" autoComplete="email" inputMode="email" required /><div className="err">Please enter a valid email.</div></div>
        <div className="field"><label htmlFor="ar-phone">Phone / WhatsApp</label><input id="ar-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" /></div>
      </div>
      <div className="row2">
        <div className="field"><label htmlFor="ar-business">Business Type</label><select id="ar-business" name="business">{BUSINESS_OPTIONS.map(o => <option key={o}>{o}</option>)}</select></div>
        <div className="field"><label htmlFor="ar-volume">Call Volume</label><select id="ar-volume" name="volume">{VOLUME_OPTIONS.map(o => <option key={o}>{o}</option>)}</select></div>
      </div>
      <div className="field"><label htmlFor="ar-msg">What should it handle?</label><textarea id="ar-msg" name="message" placeholder="Bookings, after-hours calls, common questions..." /></div>
      {TURNSTILE_KEY && <><script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer /><div className="cf-turnstile" data-sitekey={TURNSTILE_KEY} style={{ marginBottom: '16px' }} /></>}
      <div className="actions"><button type="submit" className="btn btn-pink grow" disabled={busy}>{busy ? 'Sending…' : 'Get My Free Consultation'}</button></div>
      {err && <p className="form-error" role="alert" style={{ display: 'block' }}>{err}</p>}
    </form>
  );
}
