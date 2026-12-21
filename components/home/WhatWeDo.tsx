'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import Icon from '@/components/ui/Icon';
import Reveal from '@/components/ui/Reveal';
import { whatWeDo } from '@/lib/content';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * One editorial statement that settles from grey to ink as it scrolls into
 * place (always readable: it starts at the slate tone, not faded out), then
 * four plain outcomes in a ruled 2×2.
 */
export default function WhatWeDo() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo('.wwd-st [data-w]', { color: '#5b677c' }, { color: '#0f1b33', stagger: 0.06, ease: 'none', scrollTrigger: { trigger: '.wwd-st', start: 'top 80%', end: 'bottom 45%', scrub: 0.4 } });
  }, { scope: root });

  const words = `${whatWeDo.statementA} ${whatWeDo.statementB} ${whatWeDo.statementC}`.split(' ');
  return (
    <section ref={root} className="sec t-light" aria-labelledby="wwd-h">
      <div className="wrap">
        <p className="kicker">What Horizon does</p>
        <h2 id="wwd-h" className="wwd-st">{words.map((w, i) => <span key={i} data-w>{w}{i < words.length - 1 ? ' ' : ''}</span>)}</h2>
        <div className="wwd-row">
          <p className="body">{whatWeDo.body}</p>
          <Reveal as="ul" className="wwd-out" y={20}>
            {whatWeDo.outcomes.map((o) => (
              <li key={o.title}>
                <span className="oi"><Icon name={o.icon} size={22} /></span>
                <h3 className="h4">{o.title}</h3>
                <p>{o.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
