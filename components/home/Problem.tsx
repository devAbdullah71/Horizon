'use client';

import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from 'motion/react';
import { useEffect, useId, useMemo, useState } from 'react';
import { Link } from '@/components/providers/PageTransition';
import Icon from '@/components/ui/Icon';
import { problems, problemsV4 } from '@/lib/content';
import { bookHref } from '@/lib/site';

const CUR = { USD: '$', GBP: '£', EUR: '€' } as const;
type Cur = keyof typeof CUR;

function useCount(target: number) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(target);
  const [v, setV] = useState(target);
  useEffect(() => {
    if (reduce) { setV(target); return; }
    const c = animate(mv, target, { duration: 0.6, ease: [0.16, 1, 0.3, 1], onUpdate: setV });
    return () => c.stop();
  }, [target, mv, reduce]);
  return v;
}

/** "Sound familiar?" checklist on navy, beside a plain cost calculator. */
export default function Problem() {
  const id = useId();
  const [ticked, setTicked] = useState<Set<number>>(new Set());
  const [open, setOpen] = useState<number | null>(null);
  const [leads, setLeads] = useState(100);
  const [value, setValue] = useState(1500);
  const [cur, setCur] = useState<Cur>('USD');
  const [close, setClose] = useState(25);
  const [missed, setMissed] = useState(40);

  const yearly = useMemo(() => Math.max(0, leads) * (missed / 100) * (close / 100) * Math.max(0, value) * 12, [leads, value, close, missed]);
  const customers = Math.round(Math.max(0, leads) * (missed / 100) * (close / 100) * 12);
  const shown = useCount(yearly);

  const toggle = (i: number) => setTicked((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });

  return (
    <section className="sec t-navy" id="problem" aria-labelledby="pb-h">
      <div className="wrap pb-grid">
        <div>
          <p className="kicker">Sound familiar?</p>
          <h2 id="pb-h" className="h2">{problemsV4.title}</h2>
          <p className="lead" style={{ marginTop: 22 }}>{problemsV4.body}</p>
          <ul className="pb-list">
            {problems.items.map((p, i) => {
              const on = ticked.has(i);
              const isOpen = open === i;
              return (
                <li key={p.problem} className="pb-item" data-on={on} data-open={isOpen}>
                  <div className="pb-head">
                    <button type="button" className="pb-tick" aria-pressed={on} aria-label={`This happens to us: ${p.problem}`} onClick={() => toggle(i)}>
                      <Icon name="check" size={16} strokeWidth={2.6} />
                    </button>
                    <button type="button" className="pb-toggle" aria-expanded={isOpen} aria-controls={`${id}-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                      <span className="pb-q">{p.problem}</span>
                      <Icon name="plus" size={18} className="pb-plus" />
                    </button>
                  </div>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div id={`${id}-${i}`} className="pb-more" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
                        <div className="pb-more-in">
                          <p><b>What it costs:</b> {p.cost}</p>
                          <p><b>How we fix it:</b> {p.fix}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
          <p className="pb-count" aria-live="polite">
            {ticked.size === 0
              ? 'Tick the ones that happen in your business. Open any line to see how it gets fixed.'
              : <>You ticked <b>{ticked.size} of {problems.items.length}</b>. Every one of them can be fixed inside one system.</>}
          </p>
        </div>

        <div className="calc" role="group" aria-labelledby={`${id}-cap`}>
          <span className="calc-cap" id={`${id}-cap`}>What slow follow-up could be costing you each year</span>
          <strong className="calc-num" aria-live="polite">{CUR[cur]}{Math.round(shown).toLocaleString('en-US')}</strong>
          <p className="calc-sub">About <b>{customers.toLocaleString('en-US')} customers</b> a year who may have bought from you.</p>
          <div className="calc-ctls">
            <div className="calc-two">
              <div className="calc-row">
                <label htmlFor={`${id}-leads`}>New leads per month</label>
                <input id={`${id}-leads`} className="field-in" type="number" inputMode="numeric" min={0} value={leads} onChange={(e) => setLeads(+e.target.value)} />
              </div>
              <div className="calc-row">
                <label htmlFor={`${id}-val`}>Value of a customer</label>
                <div className="money">
                  <select className="field-in" aria-label="Currency" value={cur} onChange={(e) => setCur(e.target.value as Cur)}>
                    {(Object.keys(CUR) as Cur[]).map((c) => <option key={c} value={c}>{CUR[c]} {c}</option>)}
                  </select>
                  <input id={`${id}-val`} className="field-in" type="number" inputMode="numeric" min={0} value={value} onChange={(e) => setValue(+e.target.value)} />
                </div>
              </div>
            </div>
            <div className="calc-row">
              <label htmlFor={`${id}-miss`}>Leads that don’t get a fast follow-up <output htmlFor={`${id}-miss`}>{missed}%</output></label>
              <input id={`${id}-miss`} type="range" min={0} max={100} value={missed} onChange={(e) => setMissed(+e.target.value)} style={{ ['--p' as string]: `${missed}%` }} />
            </div>
            <div className="calc-row">
              <label htmlFor={`${id}-close`}>Of those, how many you’d normally win <output htmlFor={`${id}-close`}>{close}%</output></label>
              <input id={`${id}-close`} type="range" min={0} max={100} value={close} onChange={(e) => setClose(+e.target.value)} style={{ ['--p' as string]: `${close}%` }} />
            </div>
          </div>
          <Link href={bookHref()} className="btn">Get a free lead leak audit<Icon name="arrow" size={18} className="ic" /></Link>
          <p className="calc-foot">An estimate from your own numbers: leads × missed follow-up × win rate × customer value × 12 months.</p>
        </div>
      </div>
    </section>
  );
}
