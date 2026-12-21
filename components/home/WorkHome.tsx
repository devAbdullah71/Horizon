'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, type RefObject } from 'react';
import WorkPreview from '@/components/home/WorkPreview';
import { Link } from '@/components/providers/PageTransition';
import Icon from '@/components/ui/Icon';
import SplitReveal from '@/components/ui/SplitReveal';
import { work, type WorkItem } from '@/lib/content';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function WorkCardBody({ item }: { item: WorkItem }) {
  return (
    <>
      <div className="wk-media"><WorkPreview item={item} /></div>
      <div className="wk-meta">
        <span className="wk-kind">{item.filter}</span>
        <h3 className="h3">{item.title}</h3>
        <p>{item.summary}</p>
        <div className="chips">{item.skills.map((s) => <span key={s} className="chip">{s}</span>)}</div>
      </div>
    </>
  );
}

export function WorkCard({ item, size }: { item: WorkItem; size?: 'big' | 'side' }) {
  return <article className={`wk-item${size ? ` ${size}` : ''}`}><WorkCardBody item={item} /></article>;
}

/** Image clip reveal: each preview opens from a horizon line upward as it enters. */
export function useClipReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.utils.toArray<HTMLElement>('.wk-media').forEach((m) => {
      gsap.fromTo(m, { clipPath: 'inset(100% 0% 0% 0% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: m, start: 'top 88%', once: true } });
    });
  }, { scope });
}

export default function WorkHome() {
  const root = useRef<HTMLElement>(null);
  useClipReveal(root);
  const picks = ['ai-outbound', 'assessment-funnel', 'pipeline', 'emails'].map((id) => work.find((w) => w.id === id)!).filter(Boolean);
  return (
    <section ref={root} className="sec t-off" id="work" aria-labelledby="wk-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="kicker">Example builds</p>
            <SplitReveal id="wk-h" className="h2" type="lines">What the systems actually look like.</SplitReveal>
          </div>
          <p className="lead">Workflows, funnels, pipelines and emails of the kind we build. Shown as illustrations until project screenshots are added.</p>
        </div>
        <div className="wk-grid">
          <WorkCard item={picks[0]} size="big" />
          <WorkCard item={picks[1]} size="side" />
          <WorkCard item={picks[2]} size="side" />
          <WorkCard item={picks[3]} size="big" />
        </div>
        <div className="wk-foot">
          <p className="body">See all seven example builds, filtered by type.</p>
          <Link href="/work" className="btn btn-ghost">View all work<Icon name="arrow" size={18} className="ic" /></Link>
        </div>
      </div>
    </section>
  );
}
