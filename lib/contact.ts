/** Shared by the form (client) and /api/contact (server) so both validate the same way. */
import { contactOptions } from './content';

export interface Enquiry {
  name: string;
  email: string;
  phone: string;
  role: string;
  service: string;
  message: string;
  /** honeypot: people never fill this */
  website?: string;
}
export type FieldErrors = Partial<Record<keyof Enquiry, string>>;

export const MESSAGES = {
  name: 'Enter your name.',
  email: 'Enter a valid email address.',
  phone: 'Enter a valid phone number, including country code.',
  message: 'Add a few more words (at least 15 characters).',
};

export function validate(e: Partial<Enquiry>): FieldErrors {
  const err: FieldErrors = {};
  if (!e.name || e.name.trim().length < 2 || e.name.length > 120) err.name = MESSAGES.name;
  if (!e.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email.trim()) || e.email.length > 200) err.email = MESSAGES.email;
  const digits = (e.phone || '').replace(/\D/g, '');
  if (!e.phone || !/^\+?[\d\s().-]+$/.test(e.phone.trim()) || digits.length < 8 || digits.length > 15) err.phone = MESSAGES.phone;
  if (!e.message || e.message.trim().length < 15 || e.message.length > 5000) err.message = MESSAGES.message;
  if (e.role && !contactOptions.roles.includes(e.role)) err.role = 'Choose one of the options.';
  if (e.service && !contactOptions.services.includes(e.service)) err.service = 'Choose one of the options.';
  return err;
}

/** Maps service-page titles (?service=...) onto the form's options. */
export const SERVICE_ALIASES: Record<string, string> = {
  'GoHighLevel Systems': 'Full GoHighLevel System',
  'AI Automation & Voice': 'AI Follow-up & Voice Agents',
  'Website Development': 'GHL Website or Funnel',
  'Funnels & Landing Pages': 'GHL Website or Funnel',
  'Meta Ads': 'Meta or Google Ads (in GHL)',
  'Google Ads': 'Meta or Google Ads (in GHL)',
  SEO: 'SEO',
  'Email & SMS Marketing': 'Email & SMS Campaigns',
  'A2P 10DLC Registration': 'A2P 10DLC (US texting)',
};
