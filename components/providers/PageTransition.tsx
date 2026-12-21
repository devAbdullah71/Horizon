'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import NextLink from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentProps, type MouseEvent, type ReactNode } from 'react';
import { useSmooth } from './SmoothScroll';

type Phase = 'idle' | 'cover' | 'reveal';
const Ctx = createContext<{ navigate: (href: string) => void } | null>(null);

/**
 * A quick, quiet page change: the page fades to white (~0.25s), the route
 * changes, and the new page fades back in. Anchors on the same page scroll
 * smoothly instead. Reduced motion: plain navigation.
 */
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('idle');
  const target = useRef<string | null>(null);

  const navigate = useCallback((href: string) => {
    if (reduce) { router.push(href); return; }
    if (phase !== 'idle') return;
    target.current = href;
    router.prefetch(href);
    setPhase('cover');
  }, [phase, reduce, router]);

  useEffect(() => {
    if (phase === 'cover' && target.current && pathname === target.current.split(/[?#]/)[0]) {
      target.current = null;
      setPhase('reveal');
      document.getElementById('main')?.focus({ preventScroll: true });
    }
  }, [pathname, phase]);

  return (
    <Ctx.Provider value={{ navigate }}>
      {children}
      <AnimatePresence onExitComplete={() => setPhase('idle')}>
        {phase === 'cover' && (
          <motion.div
            key="pt"
            className="pt"
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            onAnimationComplete={() => { if (target.current) router.push(target.current); }}
          />
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

/** Drop-in for next/link that routes through the page transition and smooth anchors. */
export function Link({ href, onClick, ...rest }: ComponentProps<typeof NextLink> & { href: string }) {
  const ctx = useContext(Ctx);
  const smooth = useSmooth();
  const pathname = usePathname();
  if (isExternal(href)) {
    const { prefetch: _p, replace: _r, scroll: _s, ...a } = rest as Record<string, unknown>;
    return <a href={href} onClick={onClick} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...(a as object)} />;
  }
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const [path, hash] = href.split('#');
    const samePage = href.startsWith('#') || (path || '/').split('?')[0] === pathname;
    if (hash && samePage) { e.preventDefault(); smooth?.scrollTo('#' + hash); window.history.replaceState(null, '', '#' + hash); return; }
    if (!ctx || !href.startsWith('/') || samePage) return;
    e.preventDefault();
    ctx.navigate(href);
  };
  return <NextLink href={href} onClick={handle} {...rest} />;
}
