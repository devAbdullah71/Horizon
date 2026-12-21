'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState, type FormEvent } from 'react';
import Icon from '@/components/ui/Icon';
import { contactOptions } from '@/lib/content';
import { SERVICE_ALIASES, validate, type Enquiry, type FieldErrors } from '@/lib/contact';
import { site } from '@/lib/site';

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent'; email: string }
  | { kind: 'fallback'; reason: 'not_configured' | 'failed'; mailto: string; text: string };

const REQUIRED = ['name', 'email', 'phone', 'message'] as const;

/**
 * A standard, clearly labelled form. Submission is honest: it only says
 * "sent" when the server delivered the message. If sending isn't set up
 * (no RESEND_API_KEY / CONTACT_WEBHOOK_URL) it offers a pre-filled email instead.
 */
export default function ContactForm({ defaultService }: { defaultService?: string }) {
  const pre = defaultService ? (contactOptions.services.includes(defaultService) ? defaultService : SERVICE_ALIASES[defaultService]) : undefined;
  const blank = (): Enquiry => ({ name: '', email: '', phone: '', role: '', service: pre || '', message: '', website: '' });
  const [v, setV] = useState<Enquiry>(blank);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [copied, setCopied] = useState('');
  const ref = useRef<HTMLFormElement>(null);

  const set = (k: keyof Enquiry) => (e: { target: { value: string } }) => {
    const n = { ...v, [k]: e.target.value };
    setV(n);
    if (tried) setErrors(validate(n));
  };
  const bad = (k: keyof Enquiry) => tried && !!errors[k];
  const field = (k: keyof Enquiry) => ({
    id: `cf-${k}`, name: k, value: v[k] ?? '', onChange: set(k), className: 'field-in',
    'aria-invalid': bad(k) || undefined, 'aria-describedby': bad(k) ? `cf-${k}-e` : undefined,
  });
  const err = (k: keyof Enquiry) => (bad(k) ? <span className="field-err" id={`cf-${k}-e`}>{errors[k]}</span> : null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setTried(true);
    const payload = { ...v, role: v.role || 'Other', service: v.service || 'Not sure yet' };
    const errs = validate(payload);
    setErrors(errs);
    const first = REQUIRED.find((k) => errs[k]);
    if (first) { ref.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    setStatus({ kind: 'sending' });
    const text = `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nI am a: ${payload.role}\nService: ${payload.service}\n\n${payload.message}`;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`New enquiry: ${payload.service}`)}&body=${encodeURIComponent(text)}`;
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.ok) { setStatus({ kind: 'sent', email: payload.email }); setV(blank()); setTried(false); return; }
      if (r.status === 422 && d.errors) { setErrors(d.errors); setStatus({ kind: 'idle' }); return; }
      setStatus({ kind: 'fallback', reason: d.error === 'not_configured' ? 'not_configured' : 'failed', mailto, text });
    } catch {
      setStatus({ kind: 'fallback', reason: 'failed', mailto, text });
    }
  }

  const copy = async (t: string) => {
    try { await navigator.clipboard.writeText(t); setCopied('ok'); } catch { setCopied('fail'); }
    setTimeout(() => setCopied(''), 1800);
  };

  return (
    <form ref={ref} className="form" onSubmit={submit} noValidate aria-labelledby="cf-title">
      <h2 id="cf-title" className="h3" style={{ marginBottom: 6 }}>Tell us about your business</h2>
      <p className="small" style={{ margin: '0 0 26px' }}>Fields marked “required” are needed so we can reply. It takes about two minutes.</p>
      <div className="form-grid">
        <div className="field" data-err={bad('name')}>
          <label htmlFor="cf-name">Your name <span className="opt">(required)</span></label>
          <input {...field('name')} autoComplete="name" placeholder="e.g. Sam Taylor" />
          {err('name')}
        </div>
        <div className="field" data-err={bad('email')}>
          <label htmlFor="cf-email">Email <span className="opt">(required)</span></label>
          <input {...field('email')} type="email" autoComplete="email" placeholder="you@company.com" />
          {err('email')}
        </div>
        <div className="field" data-err={bad('phone')}>
          <label htmlFor="cf-phone">Phone, with country code <span className="opt">(required)</span></label>
          <input {...field('phone')} type="tel" autoComplete="tel" placeholder="+44 7700 900000" />
          {err('phone')}
        </div>
        <div className="field">
          <label htmlFor="cf-service">What do you need help with?</label>
          <select {...field('service')}>
            <option value="">Not sure yet</option>
            {contactOptions.services.filter((s) => s !== 'Not sure yet').map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <fieldset className="field full">
          <legend>Which best describes you?</legend>
          <div className="roles">
            {contactOptions.roles.map((r) => (
              <label key={r}>
                <input type="radio" name="role" value={r} checked={v.role === r} onChange={set('role')} />
                <span>{r}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="field full" data-err={bad('message')}>
          <label htmlFor="cf-message">What’s going on? <span className="opt">(required)</span></label>
          <textarea {...field('message')} rows={5} placeholder="For example: we get leads from Facebook ads but nobody follows up fast enough, and we’d like a new website." />
          {err('message')}
        </div>
      </div>
      <div aria-hidden className="hp">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set('website')} />
      </div>
      <div className="form-foot">
        <button type="submit" className="btn" disabled={status.kind === 'sending'} aria-busy={status.kind === 'sending'}>
          {status.kind === 'sending' ? 'Sending…' : 'Send message'}<Icon name="send" size={17} className="ic" />
        </button>
        <p className="small">We only use your details to reply. We usually answer within one working day.</p>
      </div>
      <div role="status" aria-live="polite">
        <AnimatePresence mode="wait">
          {status.kind === 'sent' && (
            <motion.div key="ok" className="form-status ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <p><b>Message sent.</b> Thank you. We’ll reply to {status.email}.</p>
            </motion.div>
          )}
          {status.kind === 'fallback' && (
            <motion.div key="fb" className="form-status warn" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <p><b>Your message hasn’t been sent yet.</b> {status.reason === 'not_configured' ? 'Online sending isn’t switched on yet.' : 'We couldn’t send it just now.'}</p>
              <p><a href={status.mailto}>Open it in your email app</a> with everything filled in, or <button type="button" onClick={() => copy(`To: ${site.email}\n\n${status.text}`)}>{copied === 'ok' ? 'copied' : copied === 'fail' ? 'copy failed, try selecting the text' : 'copy the message'}</button> and email it to {site.email}.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
