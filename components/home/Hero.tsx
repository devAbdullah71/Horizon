'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { Link } from '@/components/providers/PageTransition';
import Icon from '@/components/ui/Icon';
import { heroV4 } from '@/lib/content';
import { bookHref } from '@/lib/site';

gsap.registerPlugin(SplitText, useGSAP);
const HeroOrb = dynamic(() => import('@/components/three/HeroOrb'), { ssr: false, loading: () => <div className="orb-wrap" aria-hidden /> });

const TIMES = ['just now', '2 min ago', '9 min ago', '14 min ago'];

/** Small example notifications that show, in plain terms, what the system does. */
function Feed() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % heroV4.feed.length), 2800);
    return () => window.clearInterval(id);
  }, [reduce]);
  const n = heroV4.feed.length;
  const shown = [0, 1, 2].map((k) => heroV4.feed[(i - k + n * 2) % n]);
  return (
    <div className="feed">
      <div className="feed-head"><span className="feed-live" />Your system, working in the background</div>
      <div className="feed-list">
        <AnimatePresence initial={false}>
          {shown.map((f, k) => (
            <motion.div
              key={f.title}
              className="feed-card"
              layout={!reduce}
              initial={{ opacity: 0, y: -18, scale: 0.98 }}
              animate={{ opacity: k === 2 ? 0.45 : 1, y: k * 70, scale: 1 - k * 0.025 }}
              exit={{ opacity: 0, y: 3 * 70, scale: 0.94 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ zIndex: 3 - k }}
              aria-hidden={k > 0}
            >
              <span className="feed-ic"><Icon name={f.icon} size={20} /></span>
              <span><b>{f.title}</b><span>{f.note}</span></span>
              <span className="feed-time">{TIMES[k]}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <p className="feed-note">Example notifications, for illustration</p>
    </div>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    SplitText.create('.hero-h', {
      type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
      onSplit: (self: { lines: Element[] }) => tl.from(self.lines, { yPercent: 110, duration: 1.2, stagger: 0.09 }, 0.1),
    });
    tl.from('.hero-for, .hero-body, .hero .btns, .hero-trust', { y: 18, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.35)
      .from('.feed', { y: 24, autoAlpha: 0, duration: 1.1 }, 0.9);
  }, { scope: root });

  return (
    <section ref={root} className="hero t-light" aria-labelledby="hero-h">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-for"><b>For</b>Agencies, clinics, coaches and service businesses</p>
          <h1 id="hero-h" className="h1 hero-h">{heroV4.title}</h1>
          <p className="lead hero-body">{heroV4.body}</p>
          <div className="btns">
            <Link href={bookHref()} className="btn">Book a free call<Icon name="arrow" size={18} className="ic" /></Link>
            <Link href="/#how" className="btn btn-ghost">See how it works</Link>
          </div>
          <ul className="hero-trust">
            {heroV4.trust.map((t) => <li key={t}><Icon name="check" size={18} className="ic" />{t}</li>)}
          </ul>
        </div>
        <div className="hero-stage">
          <HeroOrb />
          <div className="hero-ground" aria-hidden />
          <Feed />
        </div>
      </div>
      <div className="wrap" style={{ position: 'relative' }}><div className="hero-horizon" aria-hidden /></div>
    </section>
  );
}
