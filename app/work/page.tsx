import type { Metadata } from 'next';
import FinalCta from '@/components/home/FinalCta';
import WorkGallery from '@/components/home/WorkGallery';
import Portfolio from '@/components/work/Portfolio';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Real client work from Horizon: websites, funnels, GoHighLevel builds, n8n automation and LinkedIn outreach for Franchise Rocket, REVL Training, Realiiz, Realise Business, I&E Cabinets and more. Live links included.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <>
      <section className="phero t-light" aria-labelledby="wp-h">
        <div className="phero-arc" aria-hidden />
        <div className="wrap">
          <p className="kicker">Work</p>
          <h1 id="wp-h" className="h1">Proof, not promises.</h1>
          <p className="lead">Websites, funnels, GoHighLevel accounts and automations we’ve built for real businesses. Open the live sites, look inside the workflows, and judge the work for yourself.</p>
        </div>
      </section>
      <Portfolio />
      <section className="t-off" aria-labelledby="wg-h" style={{ paddingTop: 'clamp(72px, 9vw, 120px)' }}>
        <div className="wrap">
          <div className="sec-head stack" style={{ marginBottom: 0 }}>
            <p className="kicker">What we build</p>
            <h2 id="wg-h" className="h2">The kinds of systems behind the work.</h2>
            <p className="lead">Typical builds inside GoHighLevel, illustrated: outbound workflows, nurture sequences, funnels, pipelines, dashboards and emails.</p>
          </div>
        </div>
      </section>
      <WorkGallery />
      <FinalCta title="Want results like these for your business?" />
    </>
  );
}
