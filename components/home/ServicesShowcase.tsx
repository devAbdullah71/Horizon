'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Link } from '@/components/providers/PageTransition';
import Icon from '@/components/ui/Icon';
import SplitReveal from '@/components/ui/SplitReveal';
import { plain, serviceGroups, services } from '@/lib/content';
import { useMedia } from '@/lib/useMedia';

type Service = (typeof services)[number];
const byId = Object.fromEntries(services.map((s) => [s.id, s])) as Record<string, Service>;

function Detail({ s }: { s: Service }) {
  return (
    <>
      <div className="svc-dhead">
        <span className="svc-dic"><Icon name={s.icon} size={26} /></span>
        <div><h3 className="h3">{s.title}</h3><span className="svc-dtag">{s.tag}</span></div>
      </div>
      <p className="svc-plain">{plain[s.id]}</p>
      <p className="body">{s.body}</p>
      <ul className="svc-inc">{s.includes.map((x) => <li key={x}><Icon name="check" size={17} className="ic" />{x}</li>)}</ul>
      <p className="svc-best"><b>Best for:</b> {s.bestFor}</p>
      <Link href={`/services#${s.id}`} className="tlink">More about {s.title}<Icon name="arrow" size={17} className="ic" /></Link>
    </>
  );
}

/**
 * Services organised by what the owner wants (more leads, more enquiries,
 * automatic follow-up, compliance), not by tool. Desktop: list + sticky detail
 * panel. Mobile: the same list opens in place.
 */
export default function ServicesShowcase() {
  const narrow = useMedia('(max-width: 960px)');
  const [sel, setSel] = useState('gohighlevel-systems');
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section className="sec t-mist" id="services" aria-labelledby="svc-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="kicker">Services</p>
            <SplitReveal id="svc-h" className="h2" type="lines">Everything a lead touches, built to work together.</SplitReveal>
          </div>
          <p className="lead">Pick what you need, or let us connect the lot. Each service works on its own and gets stronger when it feeds the same GoHighLevel system.</p>
        </div>
        <div className="svc-shell">
          <div className="svc-groups">
            {serviceGroups.map((g) => (
              <div key={g.id} className="svc-g">
                <h3>{g.name}</h3>
                <p>{g.line}</p>
                <ul>
                  {g.ids.map((id) => {
                    const s = byId[id];
                    const isSel = narrow ? open === id : sel === id;
                    return (
                      <li key={id}>
                        <button
                          type="button"
                          className="svc-row"
                          data-sel={isSel}
                          {...(narrow ? { 'aria-expanded': open === id, 'aria-controls': `svc-acc-${id}` } : { 'aria-pressed': sel === id, 'aria-controls': 'svc-detail' })}
                          onClick={() => (narrow ? setOpen(open === id ? null : id) : setSel(id))}
                        >
                          <span className="t">{s.title}</span>
                          <span className="d">{plain[id]}</span>
                          <span className="a" aria-hidden><Icon name="arrow" size={16} /></span>
                        </button>
                        <AnimatePresence initial={false}>
                          {narrow && open === id && (
                            <motion.div id={`svc-acc-${id}`} className="svc-acc" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
                              <div className="svc-acc-in">
                                <p className="body">{s.body}</p>
                                <ul className="svc-inc">{s.includes.map((x) => <li key={x}><Icon name="check" size={17} className="ic" />{x}</li>)}</ul>
                                <p className="svc-best"><b>Best for:</b> {s.bestFor}</p>
                                <Link href={`/services#${id}`} className="tlink">More about {s.title}<Icon name="arrow" size={17} className="ic" /></Link>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <div className="svc-detail" id="svc-detail" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={sel} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                <Detail s={byId[sel]} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
