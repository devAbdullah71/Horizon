import type { Metadata } from 'next';
import ContactForm from '@/components/contact/ContactForm';
import { Link } from '@/components/providers/PageTransition';
import Icon from '@/components/ui/Icon';
import { site, whatsappHref } from '@/lib/site';

export const metadata: Metadata = { title: 'Contact', description: `Book a free 30-minute call or send Horizon a message. Email ${site.email}.`, alternates: { canonical: '/contact' } };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const wa = whatsappHref();
  return (
    <section className="phero t-off" aria-labelledby="ct-h">
      <div className="wrap ct-grid">
        <div className="ct-side">
          <p className="kicker">Contact</p>
          <h1 id="ct-h" className="h1">Let’s talk about your leads.</h1>
          <p className="lead">Send a message or book a free 30-minute call. We’ll look at where leads are slipping through, what to fix first, and whether a one-off build or ongoing support suits you. No obligation.</p>
          <ol className="ct-next" aria-label="What happens next">
            <li><span><b>We read your message</b><span>and reply within one working day.</span></span></li>
            <li><span><b>A free 30-minute call</b><span>to look at your current setup and goals.</span></span></li>
            <li><span><b>A clear plan and fixed quote</b><span>before any work starts. You decide from there.</span></span></li>
          </ol>
          <div className="ct-direct">
            <a href={`mailto:${site.email}`}><Icon name="mail" size={20} className="ic" />{site.email}</a>
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={20} className="ic" />WhatsApp {site.whatsapp}</a>}
            {site.bookingUrl && <Link href={site.bookingUrl}><Icon name="calendar" size={20} className="ic" />Book a 30-minute call</Link>}
          </div>
        </div>
        <div id="enquiry"><ContactForm defaultService={service} /></div>
      </div>
    </section>
  );
}
