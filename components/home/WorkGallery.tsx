'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { WorkCardBody, useClipReveal } from '@/components/home/WorkHome';
import { work, type WorkItem } from '@/lib/content';

const ALL = 'All';
const layout = (i: number): 'big' | 'side' => (Math.floor(i / 2) % 2 === 0 ? (i % 2 === 0 ? 'big' : 'side') : (i % 2 === 0 ? 'side' : 'big'));

export default function WorkGallery() {
  const root = useRef<HTMLElement>(null);
  const [f, setF] = useState<string>(ALL);
  const filters = useMemo(() => [ALL, ...Array.from(new Set(work.map((w) => w.filter)))], []);
  const items: WorkItem[] = f === ALL ? work : work.filter((w) => w.filter === f);
  useClipReveal(root);
  return (
    <section ref={root} className="sec t-off" aria-label="Example builds" style={{ paddingTop: 'clamp(56px, 7vw, 88px)' }}>
      <div className="wrap">
        <div className="filters" role="group" aria-label="Filter by type">
          {filters.map((x) => <button key={x} type="button" aria-pressed={f === x} onClick={() => setF(x)}>{x}</button>)}
        </div>
        <p className="sr" aria-live="polite">{items.length} builds shown</p>
        <motion.div className="wk-grid" layout>
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((w, i) => (
              <motion.article key={w.id} className={`wk-item ${items.length === 1 ? 'big' : layout(i)}`} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                <WorkCardBody item={w} />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
