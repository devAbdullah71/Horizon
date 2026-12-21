'use client';

import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePathname } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from 'react';

gsap.registerPlugin(ScrollTrigger);

type ScrollTo = (target: string | HTMLElement | number, opts?: { immediate?: boolean }) => void;
const Ctx = createContext<{ lenis: () => Lenis | null; scrollTo: ScrollTo } | null>(null);
export const useSmooth = () => useContext(Ctx);

const OFFSET = -88; // clears the sticky header

/**
 * One scroll system, one animation clock: Lenis is driven by GSAP's ticker and
 * feeds ScrollTrigger, so pinned / scrubbed timelines and smooth scrolling never fight.
 * Also owns in-page anchor scrolling (/#process etc.).
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const ref = useRef<Lenis | null>(null);
  const pathname = usePathname();

  const scrollTo = useCallback<ScrollTo>((target, opts) => {
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
    if (el === null) return;
    if (ref.current) ref.current.scrollTo(el as HTMLElement | number, { offset: typeof el === 'number' ? 0 : OFFSET, immediate: opts?.immediate, duration: 1.2 });
    else if (typeof el === 'number') window.scrollTo(0, el);
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + OFFSET, behavior: opts?.immediate ? 'auto' : 'smooth' });
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.1, autoRaf: false });
    ref.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      ref.current = null;
    };
  }, []);

  // New route: top of page, or the #anchor if the URL has one. Then re-measure triggers.
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.length > 1) {
      const t = window.setTimeout(() => scrollTo(hash, { immediate: true }), 60);
      const r = window.setTimeout(() => ScrollTrigger.refresh(), 200);
      return () => { window.clearTimeout(t); window.clearTimeout(r); };
    }
    ref.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    return () => window.clearTimeout(id);
  }, [pathname, scrollTo]);

  return <Ctx.Provider value={{ lenis: () => ref.current, scrollTo }}>{children}</Ctx.Provider>;
}
