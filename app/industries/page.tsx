import type { Metadata } from 'next';
import FinalCta from '@/components/home/FinalCta';
import { Link } from '@/components/providers/PageTransition';
import Icon from '@/components/ui/Icon';
import { landingHref, ofKind } from '@/lib/landings';

export const metadata: Metadata = {
  title: 'Industries',
  description: 'Lead follow-up, booking and CRM systems for home service businesses, dental and private clinics, and estate agents, built by Horizon Technovations.',
  alternates: { canonical: '/industries' },
};

export default function IndustriesPage() {
  const groups = [
    { title: 'Industries', items: ofKind('industry') },
    { title: 'Services', items: ofKind('service') },
  ];
  return (
    <>
      <section className="phero t-light" aria-labelledby="ip-h">
        <div className="phero-arc" aria-hidden />
        <div className="wrap">
          <p className="kicker">Who we help</p>
          <h1 id="ip-h" className="h1">Systems shaped around how your business works.</h1>
          <p className="lead">The same building blocks (fast replies, clear pipelines, automatic follow-up) set up differently for each kind of business.</p>
        </div>
      </section>
      {groups.map((g, i) => (
        <section key={g.title} className={`sec ${i ? 't-mist' : 't-light'}`} aria-labelledby={`ig-${i}`}>
          <div className="wrap">
            <div className="sec-head stack"><h2 id={`ig-${i}`} className="h2">{g.title}</h2></div>
            <ul className="lp-index">
              {g.items.map((l) => (
                <li key={l.slug}>
                  <Link href={landingHref(l)}>
                    <span className="kicker">{l.kicker}</span>
                    <h3 className="h4">{l.h1}</h3>
                    <p>{l.metaDescription}</p>
                    <span className="tlink">Read more<Icon name="arrow" size={16} className="ic" /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <FinalCta />
    </>
  );
}
