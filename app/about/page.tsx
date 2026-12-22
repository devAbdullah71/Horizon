import type { Metadata } from 'next';
import Faq from '@/components/home/Faq';
import FinalCta from '@/components/home/FinalCta';
import Founder from '@/components/home/Founder';
import Icon from '@/components/ui/Icon';
import Reveal from '@/components/ui/Reveal';
import { about } from '@/lib/content';

export const metadata: Metadata = { title: 'About', description: 'Founded by Abdullah Imran, Horizon Technovations builds GoHighLevel systems that respond to, capture, follow up, book and win back leads, so follow-up never depends on memory.', alternates: { canonical: '/about' } };

export default function AboutPage() {
  return (
    <>
      <section className="phero t-light" aria-labelledby="ab-h">
        <div className="phero-arc" aria-hidden />
        <div className="wrap">
          <p className="kicker">About Horizon</p>
          <h1 id="ab-h" className="h1">Follow-up that never depends on memory.</h1>
          <p className="lead">Most businesses don’t need more leads. They need to stop losing the ones they’ve already paid for. That’s the only problem Horizon is built to solve.</p>
        </div>
      </section>
      <section className="sec-tight t-light" aria-label="Mission and vision" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="ab-mv">
            <div><span className="lab">Our mission</span><p>{about.mission}</p></div>
            <div><span className="lab">Where we’re heading</span><p>{about.vision}</p></div>
          </div>
        </div>
      </section>
      <Founder more={false} />
      <section className="sec t-mist" aria-labelledby="ab-c">
        <div className="wrap">
          <div className="sec-head">
            <div><p className="kicker">How we work</p><h2 id="ab-c" className="h2">Six commitments on every project.</h2></div>
            <p className="lead">The standards a build has to meet before it’s handed over to you.</p>
          </div>
          <Reveal as="ul" className="ab-commit" y={16} stagger={0.05}>
            {about.commitments.map((c) => <li key={c.title}><h3 className="h4">{c.title}</h3><p>{c.body}</p></li>)}
          </Reveal>
        </div>
      </section>
      <section className="sec t-navy" aria-labelledby="ab-o">
        <div className="wrap pb-grid">
          <div>
            <p className="kicker">What changes</p>
            <h2 id="ab-o" className="h2">What a finished system does for you, every day.</h2>
            <p className="lead" style={{ marginTop: 22 }}>Five things that run in the background once your system is live, without anyone needing to remember.</p>
          </div>
          <ul className="ab-out">{about.outcomes.map((o) => <li key={o}><Icon name="check" size={22} className="ic" />{o}</li>)}</ul>
        </div>
      </section>
      <Faq />
      <FinalCta />
    </>
  );
}
