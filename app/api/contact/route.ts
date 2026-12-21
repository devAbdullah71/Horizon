import { NextResponse } from 'next/server';
import { validate, type Enquiry } from '@/lib/contact';

/**
 * Contact endpoint. Delivery is chosen by environment variables (.env.example):
 *   RESEND_API_KEY + CONTACT_TO_EMAIL -> email via Resend
 *   CONTACT_WEBHOOK_URL               -> JSON POST (GoHighLevel inbound webhook, Zapier, Make, n8n…)
 * With neither set it returns 503 { error: "not_configured" } and the form shows an
 * honest "email us instead" fallback. Success is only reported when delivery succeeded.
 * Add rate limiting at your host before launch.
 */
export async function POST(req: Request) {
  let body: Partial<Enquiry>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: 'bad_request' }, { status: 400 }); }
  if (body.website) return NextResponse.json({ ok: true }); // honeypot

  const errors = validate(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, error: 'invalid', errors }, { status: 422 });
  const e = body as Enquiry;
  const text = `Name: ${e.name}\nEmail: ${e.email}\nPhone: ${e.phone}\nI am a: ${e.role || '-'}\nService: ${e.service || '-'}\n\n${e.message}`;

  try {
    if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || 'Horizon Website <onboarding@resend.dev>',
          to: [process.env.CONTACT_TO_EMAIL],
          reply_to: e.email,
          subject: `New enquiry: ${e.service || 'General'} (${e.name})`,
          text,
        }),
      });
      if (!r.ok) throw new Error(`Resend ${r.status}`);
      return NextResponse.json({ ok: true });
    }
    if (process.env.CONTACT_WEBHOOK_URL) {
      const r = await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: e.name, email: e.email, phone: e.phone, role: e.role, service: e.service, message: e.message, source: 'horizon-website', receivedAt: new Date().toISOString() }),
      });
      if (!r.ok) throw new Error(`Webhook ${r.status}`);
      return NextResponse.json({ ok: true });
    }
  } catch (err) {
    console.error('[contact] delivery failed', err);
    return NextResponse.json({ ok: false, error: 'delivery_failed' }, { status: 502 });
  }
  return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });
}
