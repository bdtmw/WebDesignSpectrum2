import { NextResponse } from 'next/server';
import { createHash } from 'node:crypto';

type Lead = {
  project?: string; budget?: string; name?: string; email?: string;
  phone?: string; message?: string; sms?: string; company?: string;
  // MVP landing page extras
  source?: string; build?: string; start?: string; eventId?: string; fbp?: string; fbc?: string;
  pageUrl?: string; turnstile?: string;
  utm_source?: string; utm_medium?: string; utm_campaign?: string; utm_term?: string; utm_content?: string;
  fbclid?: string; gclid?: string;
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

  // Optional Cloudflare Turnstile check (only enforced when TURNSTILE_SECRET_KEY is set)
  const tsSecret = process.env.TURNSTILE_SECRET_KEY;
  if (tsSecret) {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: tsSecret, response: clean(body.turnstile, 4000) }),
    }).then((x) => x.json()).catch(() => ({ success: false }));
    if (!r.success) return NextResponse.json({ ok: false, error: 'Spam check failed. Please try again.' }, { status: 422 });
  }

  const isMvp = clean(body.source, 50) === 'mvp-development';
  const lead: Record<string, string | boolean> = {
    project: clean(body.project, 100),
    budget: clean(body.budget, 100),
    name: clean(body.name, 200),
    email: clean(body.email, 200),
    phone: clean(body.phone, 50),
    message: clean(body.message),
    smsConsent: body.sms === 'on',
  };
  if (isMvp) {
    Object.assign(lead, {
      source: 'mvp-development', build: clean(body.build, 100), start: clean(body.start, 100),
      pageUrl: clean(body.pageUrl, 500),
      utm_source: clean(body.utm_source, 200), utm_medium: clean(body.utm_medium, 200), utm_campaign: clean(body.utm_campaign, 200),
      utm_term: clean(body.utm_term, 200), utm_content: clean(body.utm_content, 200), fbclid: clean(body.fbclid, 300), gclid: clean(body.gclid, 300),
    });
    lead.project = lead.project || `MVP: ${lead.build}`;
  }
  if (String(lead.name).length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(lead.email))) {
    return NextResponse.json({ ok: false, error: 'Name and a valid email are required' }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;
  if (key && to) {
    const html = Object.entries(lead).filter(([, v]) => v !== '' && v !== false).map(([k, v]) => `<p><b>${k}</b>: ${esc(String(v))}</p>`).join('');
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL || 'Web Design Spectrum <onboarding@resend.dev>',
        to: [to],
        reply_to: lead.email,
        subject: isMvp ? `New MVP lead: ${lead.build || 'MVP'} – ${lead.name}` : `New quote request: ${lead.project || 'Website'} – ${lead.name}`,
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

  // Meta Conversions API (server-side Lead), deduplicated with the browser Pixel via event_id
  const pixel = process.env.META_PIXEL_ID || process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const capiToken = process.env.META_CAPI_TOKEN;
  if (isMvp && pixel && capiToken) {
    const sha = (v: string) => createHash('sha256').update(v.trim().toLowerCase()).digest('hex');
    const digits = String(lead.phone).replace(/\D/g, '');
    const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim();
    try {
      const r = await fetch(`https://graph.facebook.com/v19.0/${pixel}/events?access_token=${encodeURIComponent(capiToken)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: [{
            event_name: 'Lead',
            event_time: Math.floor(Date.now() / 1000),
            event_id: clean(body.eventId, 100) || undefined,
            action_source: 'website',
            event_source_url: clean(body.pageUrl, 500) || undefined,
            user_data: {
              em: [sha(String(lead.email))],
              ...(digits ? { ph: [sha(digits)] } : {}),
              ...(ip ? { client_ip_address: ip } : {}),
              client_user_agent: req.headers.get('user-agent') || undefined,
              fbp: clean(body.fbp, 200) || undefined,
              fbc: clean(body.fbc, 300) || undefined,
            },
            custom_data: { content_name: 'MVP Development $999', build: lead.build },
          }],
        }),
      });
      if (!r.ok) console.error('[capi] failed', r.status, await r.text());
    } catch (e) { console.error('[capi] error', e); }
  }
  return NextResponse.json({ ok: true });
}
