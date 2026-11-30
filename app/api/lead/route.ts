import { NextResponse } from 'next/server';

type Lead = {
  project?: string; budget?: string; name?: string; email?: string;
  phone?: string; message?: string; sms?: string; company?: string;
};

const clean = (v: unknown, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function POST(req: Request) {
  let body: Lead;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field
  if (clean(body.company)) return NextResponse.json({ ok: true });

  const lead = {
    project: clean(body.project, 100),
    budget: clean(body.budget, 100),
    name: clean(body.name, 200),
    email: clean(body.email, 200),
    phone: clean(body.phone, 50),
    message: clean(body.message),
    smsConsent: body.sms === 'on',
  };
  if (lead.name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ ok: false, error: 'Name and a valid email are required' }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;
  if (key && to) {
    const html = Object.entries(lead).map(([k, v]) => `<p><b>${k}</b>: ${esc(String(v))}</p>`).join('');
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL || 'Web Design Spectrum <onboarding@resend.dev>',
        to: [to],
        reply_to: lead.email,
        subject: `New quote request: ${lead.project || 'Website'} – ${lead.name}`,
        html,
      }),
    });
    if (!res.ok) {
      console.error('[lead] email failed', res.status, await res.text());
      return NextResponse.json({ ok: false, error: 'Could not send' }, { status: 502 });
    }
  } else {
    // No email provider configured yet: lead is logged on the server.
    console.log('[lead]', lead);
  }
  return NextResponse.json({ ok: true });
}
