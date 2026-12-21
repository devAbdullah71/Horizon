'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import Icon from '@/components/ui/Icon';
import SplitReveal from '@/components/ui/SplitReveal';
import { process } from '@/lib/content';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Five project stages on navy; the line draws across as the section scrolls through. */
export default function Process() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const track = root.current?.querySelector<HTMLElement>('.proc-track');
    if (!track) return;
    gsap.fromTo(track, { '--pp': 0 }, { '--pp': 1, ease: 'none', scrollTrigger: { trigger: track, start: 'top 75%', end: 'bottom 45%', scrub: 0.5 } });
    gsap.from('.proc-step', { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: track, start: 'top 80%', once: true } });
  }, { scope: root });

  return (
    <section ref={root} className="sec t-navy" id="process" aria-labelledby="proc-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="kicker">Our process</p>
            <SplitReveal id="proc-h" className="h2" type="lines">From first call to a system that runs itself.</SplitReveal>
          </div>
          <p className="lead">{process.body} Nothing is built until the plan, scope and price are agreed.</p>
        </div>
        <div className="proc-track">
          <div className="proc-line" aria-hidden><i /></div>
          <ol className="proc-list">
          {process.steps.map((s, i) => (
            <li key={s.title} className="proc-step">
              <span className="proc-dot"><Icon name={s.icon} size={22} /></span>
              <span className="n">Step {i + 1}</span>
              <h3 className="h3">{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
