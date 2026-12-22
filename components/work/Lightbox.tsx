'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from '@/components/ui/Icon';
import { useSmooth } from '@/components/providers/SmoothScroll';
import type { Project, Proof } from '@/lib/portfolio';
import LivePreview from './LivePreview';

export type Slide = { type: 'live'; project: Project } | { type: 'proof'; project: Project; proof: Proof };

export const slidesFor = (p: Project): Slide[] => [{ type: 'live', project: p }, ...p.proofs.map((proof) => ({ type: 'proof' as const, project: p, proof }))];

/** Full-screen viewer for a project's live site and its proof screenshots. */
export default function Lightbox({ slides, index, onClose, onIndex }: { slides: Slide[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const smooth = useSmooth();
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const open = index !== null;
  const s = open ? slides[index] : null;

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    smooth?.lenis()?.stop();
    document.documentElement.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && slides.length > 1) onIndex(((index ?? 0) + 1) % slides.length);
      if (e.key === 'ArrowLeft' && slides.length > 1) onIndex(((index ?? 0) - 1 + slides.length) % slides.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      smooth?.lenis()?.start();
      prev?.focus?.();
    };
  }, [open, index, slides.length, onClose, onIndex, smooth]);

  if (typeof document === 'undefined') return null;
  return createPortal(
    <AnimatePresence>
      {s && (
        <motion.div className="lbx" role="dialog" aria-modal="true" aria-label={`${s.project.client}: ${s.type === 'live' ? 'live site' : s.proof.title}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <div className="lbx-bg" onClick={onClose} aria-hidden />
          <motion.div className="lbx-panel" initial={{ y: 24, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 16, opacity: 0 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
            <header className="lbx-top">
              <div className="lbx-title">
                <b>{s.project.client}</b>
                <span>{s.type === 'live' ? (s.project.embeddable ? 'Live site, running right here' : 'Live site') : s.proof.title}</span>
              </div>
              <div className="lbx-actions">
                {s.type === 'live' && s.project.embeddable && (
                  <div className="lbx-dev" role="group" aria-label="Preview size">
                    <button type="button" aria-pressed={device === 'desktop'} onClick={() => setDevice('desktop')}><Icon name="desktop" size={17} /><span className="sr">Desktop</span></button>
                    <button type="button" aria-pressed={device === 'mobile'} onClick={() => setDevice('mobile')}><Icon name="mobile" size={17} /><span className="sr">Mobile</span></button>
                  </div>
                )}
                <a className="btn btn-sm" href={s.project.url} target="_blank" rel="noopener noreferrer">Open live site<Icon name="external" size={16} className="ic" /></a>
                <button ref={closeBtn} type="button" className="lbx-x" onClick={onClose} aria-label="Close"><Icon name="x" size={20} /></button>
              </div>
            </header>

            <div className="lbx-stage" data-lenis-prevent>
              {s.type === 'live' ? (
                s.project.embeddable ? (
                  <div className={`lbx-live ${device}`}>
                    <LivePreview key={device} url={s.project.url} title={s.project.client} width={device === 'mobile' ? 390 : 1366} />
                  </div>
                ) : (
                  <div className="lbx-shot">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.project.cover} alt={`${s.project.client} homepage`} />
                    <p className="lbx-note"><Icon name="shield" size={16} />This site doesn’t allow itself to be shown inside other websites, so this is a screenshot. Use “Open live site” to see it running.</p>
                  </div>
                )
              ) : s.proof.kind === 'page' ? (
                <div className="lbx-page">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.proof.src} alt={s.proof.title} width={s.proof.w} height={s.proof.h} />
                </div>
              ) : (
                <div className="lbx-shot">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.proof.src} alt={s.proof.title} width={s.proof.w} height={s.proof.h} />
                </div>
              )}
            </div>

            <footer className="lbx-foot">
              <p>{s.type === 'live' ? (s.project.urlNote ? `${s.project.urlNote}. ` : '') + s.project.role : s.proof.caption}</p>
              {slides.length > 1 && (
                <div className="lbx-nav">
                  <button type="button" onClick={() => onIndex((index! - 1 + slides.length) % slides.length)} aria-label="Previous"><Icon name="chevronL" size={18} /></button>
                  <span>{index! + 1} / {slides.length}</span>
                  <button type="button" onClick={() => onIndex((index! + 1) % slides.length)} aria-label="Next"><Icon name="chevron" size={18} /></button>
                </div>
              )}
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
