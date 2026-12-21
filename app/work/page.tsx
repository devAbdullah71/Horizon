import type { Metadata } from 'next';
import FinalCta from '@/components/home/FinalCta';
import WorkGallery from '@/components/home/WorkGallery';

export const metadata: Metadata = { title: 'Work', description: 'Example GoHighLevel builds: AI outbound workflows, nurture sequences, funnels, membership sites, pipelines, dashboards and branded email templates.', alternates: { canonical: '/work' } };

export default function WorkPage() {
  return (
    <>
      <section className="phero t-light" aria-labelledby="wp-h">
        <div className="phero-arc" aria-hidden />
        <div className="wrap">
          <p className="kicker">Work</p>
          <h1 id="wp-h" className="h1">Example builds, explained plainly.</h1>
          <p className="lead">The kinds of workflows, funnels, pipelines and emails we build inside GoHighLevel. Each preview is an illustration until real project screenshots are added.</p>
        </div>
      </section>
      <WorkGallery />
      <FinalCta title="Want one of these for your business?" />
    </>
  );
}
