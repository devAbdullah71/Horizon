'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { useSmooth } from '@/components/providers/SmoothScroll';
import Icon from '@/components/ui/Icon';
import { fiveMoments } from '@/lib/content';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The five moments every lead passes through, as a guided walkthrough: a
 * sticky list on the left tracks which moment you're reading; each panel says
 * what goes wrong, what it costs, and what we set up instead.
 */
export default function HowItWorks() {
  const root = useRef<HTMLElement>(null);
  const smooth = useSmooth();
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const panels = gsap.utils.toArray<HTMLElement>('.how-panel');
    panels.forEach((p, i) => {
      ScrollTrigger.create({ trigger: p, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => { if (s.isActive) setActive(i); } });
    });
    const rail = root.current?.querySelector<HTMLElement>('.how-track');
    ScrollTrigger.create({
      trigger: '.how-panels', start: 'top 55%', end: 'bottom 55%',
      onUpdate: (s) => rail?.style.setProperty('--hp', s.progress.toFixed(3)),
    });
  }, { scope: root });

  const go = (i: number) => smooth?.scrollTo(`#moment-${i}`);

  return (
    <section ref={root} className="sec t-light" id="how" aria-labelledby="how-h">
      <div className="wrap how-grid">
        <div className="how-rail">
          <p className="kicker">How it works</p>
          <h2 id="how-h" className="h2">Every lead passes through five moments.</h2>
          <p className="lead" style={{ marginTop: 22 }}>Drop any one and the lead goes cold. Most businesses don’t have a lead problem, they have a follow-up problem: nobody got back to the lead in time, so they went with whoever did.</p>
          <div className="how-track">
          <span className="how-prog" aria-hidden />
          <ol className="how-steps">
            {fiveMoments.map((m, i) => (
              <li key={m.name} data-on={i === active} data-done={i < active}>
                <button type="button" onClick={() => go(i)} aria-current={i === active ? 'step' : undefined}>
                  <span className="dot"><Icon name={m.icon} size={18} /></span>{m.name}
                </button>
              </li>
            ))}
          </ol>
          </div>
        </div>
        <div className="how-panels">
          {fiveMoments.map((m, i) => (
            <article key={m.name} id={`moment-${i}`} className="how-panel" data-on={i === active} aria-labelledby={`moment-${i}-h`}>
              <span className="how-n"><Icon name={m.icon} size={18} />Moment {i + 1} of 5</span>
              <h3 id={`moment-${i}-h`} className="h3">{m.name}</h3>
              <div className="how-cols">
                <div className="how-box bad">
                  <h4><Icon name="x" size={16} />Where it goes wrong</h4>
                  <ul>{m.leak.map((l) => <li key={l}>{l}</li>)}</ul>
                  <p className="how-cost">{m.cost}</p>
                </div>
                <div className="how-box good">
                  <h4><Icon name="check" size={16} />What we set up</h4>
                  <p>{m.fix}</p>
                </div>
              </div>
              <div className="chips">{m.tools.map((t) => <span key={t} className="chip">{t}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
