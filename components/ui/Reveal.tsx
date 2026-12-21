'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Staggers its direct children (or `[data-r]` descendants) in as the group
 * enters the viewport. Used for card grids so they arrive as one movement,
 * not as scattered individual fades.
 */
export default function Reveal({ as: Tag = 'div', children, className, style, y = 28, stagger = 0.07, selector }: { as?: ElementType; children: ReactNode; className?: string; style?: CSSProperties; y?: number; stagger?: number; selector?: string }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const items = selector ? el.querySelectorAll(selector) : el.children;
      gsap.from(items, {
        y,
        autoAlpha: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    },
    { scope: ref },
  );
  return <Tag ref={ref} className={className} style={style}>{children}</Tag>;
}
