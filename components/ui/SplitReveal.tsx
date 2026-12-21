'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';

gsap.registerPlugin(SplitText, ScrollTrigger, useGSAP);

type Props = {
  as?: ElementType;
  type?: 'words' | 'chars' | 'lines';
  immediate?: boolean;
  delay?: number;
  className?: string;
  id?: string;
  style?: CSSProperties;
  children: ReactNode;
};

/**
 * Masked headline reveal (GSAP SplitText). Works on headings that contain
 * styled spans (e.g. the gradient accent): SplitText keeps nested elements.
 * autoSplit re-splits after fonts load; aria-label keeps it readable.
 */
export default function SplitReveal({ as: Tag = 'h2', type = 'words', immediate, delay = 0, children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      let played = false;
      SplitText.create(el, {
        type: type === 'chars' ? 'words,chars' : type,
        mask: type === 'lines' ? 'lines' : 'words',
        wordsClass: 'split-word',
        charsClass: 'split-char',
        autoSplit: true,
        onSplit(self: { chars: Element[]; words: Element[]; lines: Element[] }) {
          if (played) return;
          const targets = type === 'chars' ? self.chars : type === 'lines' ? self.lines : self.words;
          return gsap.from(targets, {
            yPercent: 115,
            duration: type === 'chars' ? 1 : 0.95,
            ease: 'expo.out',
            stagger: type === 'chars' ? 0.016 : 0.04,
            delay,
            onComplete: () => { played = true; },
            scrollTrigger: immediate ? undefined : { trigger: el, start: 'top 88%', once: true },
          });
        },
      });
    },
    { scope: ref },
  );
  return <Tag ref={ref} {...rest}>{children}</Tag>;
}
