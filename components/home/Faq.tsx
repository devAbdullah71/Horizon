'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';
import { Link } from '@/components/providers/PageTransition';
import Icon from '@/components/ui/Icon';
import { faqs } from '@/lib/content';
import { bookHref, site } from '@/lib/site';

export default function Faq() {
  const id = useId();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="sec t-light" id="faq" aria-labelledby="faq-h">
      <div className="wrap faq-grid">
        <div className="faq-side">
          <p className="kicker">Questions</p>
          <h2 id="faq-h" className="h2">The things owners usually ask first.</h2>
          <p className="body">Can’t see yours? Ask it on a free call, or email <a className="tlink" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <div className="btns"><Link href={bookHref()} className="btn">Book a free call</Link></div>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="faq-item" data-open={isOpen}>
                <h3 style={{ margin: 0 }}>
                  <button type="button" className="faq-q" aria-expanded={isOpen} aria-controls={`${id}-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                    {f.q}<span className="faq-ic" aria-hidden><Icon name="plus" size={18} /></span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`${id}-${i}`} role="region" className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
