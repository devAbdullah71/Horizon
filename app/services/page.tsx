import type { Metadata } from 'next';
import FinalCta from '@/components/home/FinalCta';
import Process from '@/components/home/Process';
import Ways from '@/components/home/Ways';
import { Link } from '@/components/providers/PageTransition';
import Icon from '@/components/ui/Icon';
import { plain, serviceGroups, services } from '@/lib/content';
import { landingHref, ofKind } from '@/lib/landings';

/** Detailed pages for some services. */
const DEEP: Record<string, { href: string; label: string }[]> = {
  'gohighlevel-systems': [{ href: '/services/gohighlevel-crm', label: 'GoHighLevel CRM in detail' }, { href: '/services/missed-call-text-back', label: 'Missed-call text-back' }],
  'ai-automation': [{ href: '/services/ai-receptionist', label: 'AI receptionist in detail' }, { href: '/services/n8n-automation', label: 'Custom n8n automation' }],
};


export const metadata: Metadata = {
  title: 'Services',
  description: 'GoHighLevel systems, AI automation and voice, websites, funnels, Meta and Google ads, SEO, email and SMS, and A2P 10DLC registration, grouped by what they do for your business.',
  alternates: { canonical: '/services' },
};

const byId = Object.fromEntries(services.map((s) => [s.id, s]));
const THEMES = ['t-light', 't-mist', 't-light', 't-mist'];

export default function ServicesPage() {
  return (
    <>
      <section className="phero t-light" aria-labelledby="sp-h">
        <div className="phero-arc" aria-hidden />
        <div className="wrap">
          <p className="kicker">Services</p>
          <h1 id="sp-h" className="h1">Nine services, one goal: no lead left waiting.</h1>
          <p className="lead">Grouped by what they do for your business. Use one on its own, or connect them so every lead is captured, followed up and booked automatically.</p>
          <nav className="jump" aria-label="Service groups">
            {serviceGroups.map((g) => <a key={g.id} href={`#${g.id}`}>{g.name}</a>)}
          </nav>
        </div>
      </section>
      {serviceGroups.map((g, gi) => (
        <section key={g.id} id={g.id} className={`sp-group ${THEMES[gi]}`} aria-labelledby={`${g.id}-h`}>
          <div className="wrap">
            <div className="sp-ghead">
              <div>
                <p className="kicker">Goal {gi + 1} of {serviceGroups.length}</p>
                <h2 id={`${g.id}-h`} className="h2">{g.name}</h2>
              </div>
              <p className="lead">{g.line}</p>
            </div>
            {g.ids.map((id) => {
              const s = byId[id];
              return (
                <article key={id} id={id} className="sp-svc" aria-labelledby={`${id}-t`}>
                  <div>
                    <span className="svc-dic"><Icon name={s.icon} size={26} /></span>
                    <h3 id={`${id}-t`} className="h3">{s.title}</h3>
                    <p className="svc-dtag">{s.tag}</p>
                    <p className="svc-plain">{plain[id]}</p>
                    <p className="body">{s.body}</p>
                    <p style={{ marginTop: 22 }}>
                      <Link href={`/contact?service=${encodeURIComponent(s.title)}`} className="tlink">Ask about {s.title}<Icon name="arrow" size={17} className="ic" /></Link>
                    </p>
                    {DEEP[id] && <p className="sp-deep">{DEEP[id].map((d) => <Link key={d.href} href={d.href} className="tlink">{d.label}<Icon name="arrow" size={15} className="ic" /></Link>)}</p>}
                  </div>
                  <div className="sp-right">
                    <h4 className="h4">What’s included</h4>
                    <ul className="svc-inc">{s.includes.map((x) => <li key={x}><Icon name="check" size={17} className="ic" />{x}</li>)}</ul>
                    <p className="svc-best"><b>Best for:</b> {s.bestFor}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
      <section className="lp-related t-light" aria-label="Guides by industry">
        <div className="wrap">
          <p className="kicker">By industry</p>
          <ul>{ofKind('industry').map((l) => <li key={l.slug}><Link href={landingHref(l)}><span>Industry</span>{l.kicker.replace(/^For /, '').replace(/^./, (c) => c.toUpperCase())}<Icon name="arrow" size={17} className="ic" /></Link></li>)}</ul>
        </div>
      </section>
      <Ways />
      <Process />
      <FinalCta title="Not sure which you need?" body="Most businesses need two or three of these working together. On a free 30-minute call we’ll work out which, in what order, and what it would cost." />
    </>
  );
}
