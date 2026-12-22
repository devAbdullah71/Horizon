'use client';

import { AnimatePresence, motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Link } from '@/components/providers/PageTransition';
import { useSmooth } from '@/components/providers/SmoothScroll';
import Icon from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Logo';
import { bookHref, site } from '@/lib/site';

/** Sticky white bar: logo, five plain links, one clear action. Full-screen list on mobile. */
export default function Nav() {
  const pathname = usePathname();
  const smooth = useSmooth();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    const l = smooth?.lenis();
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) l?.stop(); else l?.start();
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open, smooth]);

  const current = (href: string) => (href === pathname ? 'page' : undefined);

  return (
    <>
      <header className={`nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
        <div className="wrap nav-in">
          <Link href="/" aria-label="Horizon Technovations home"><Logo /></Link>
          <nav aria-label="Main">
            <ul className="nav-links">
              {site.nav.map((n) => (
                <li key={n.href}><Link href={n.href} aria-current={current(n.href)}>{n.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="nav-cta">
            <Link href={bookHref()} className="btn btn-sm">Book a free call</Link>
            <button type="button" className="nav-burger" aria-expanded={open} aria-controls="mnav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
              <Icon name={open ? 'x' : 'menu'} size={20} />
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div id="mnav" className="mnav" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}>
            <nav aria-label="Mobile">
              <ul>
                {[{ href: '/', label: 'Home' }, ...site.nav].map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i + 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
                    <Link href={n.href} onClick={() => setOpen(false)} aria-current={current(n.href)}>{n.label}<Icon name="arrow" size={20} /></Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <Link href={bookHref()} className="btn" onClick={() => setOpen(false)}>Book a free call</Link>
            <p className="mnav-foot">Prefer email? <a href={`mailto:${site.email}`}>{site.email}</a></p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
