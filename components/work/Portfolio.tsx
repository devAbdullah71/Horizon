'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useMemo, useState } from 'react';
import Icon from '@/components/ui/Icon';
import { Link } from '@/components/providers/PageTransition';
import { caseForProject } from '@/lib/landings';
import { projects, TAGS, type Project, type Tag } from '@/lib/portfolio';
import Lightbox, { slidesFor, type Slide } from './Lightbox';
import LivePreview from './LivePreview';

const ALL = 'All work';
const ease = [0.16, 1, 0.3, 1] as const;

const proofLabel = (p: Project) => {
  const n = p.proofs.length;
  const shots = p.proofs.filter((x) => x.kind === 'image').length;
  const pages = n - shots;
  const parts = ['live site'];
  if (shots) parts.push(`${shots} screenshot${shots > 1 ? 's' : ''}`);
  if (pages) parts.push(`full page capture`);
  return `${n + 1} proofs: ${parts.join(' + ')}`;
};

/* ---------- browser chrome ---------- */
function Chrome({ p, live, onLive, onExpand }: { p: Project; live?: boolean; onLive?: () => void; onExpand: () => void }) {
  return (
    <div className="bw-bar">
      <span className="bw-dots" aria-hidden><i /><i /><i /></span>
      <span className="bw-url"><Icon name="shield" size={13} />{p.host}</span>
      <span className="bw-act">
        {p.embeddable && onLive && !live && <button type="button" onClick={onLive}><Icon name="eye" size={15} /><span className="bw-lbl">Preview live</span></button>}
        <button type="button" onClick={onExpand} aria-label={`Expand ${p.client}`}><Icon name="expand" size={15} /></button>
        <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.client} live site in a new tab`}><Icon name="external" size={15} /></a>
      </span>
    </div>
  );
}

/* ---------- featured case study: stage + proof rail ---------- */
function Featured({ p, i, open }: { p: Project; i: number; open: (slides: Slide[], idx: number) => void }) {
  const slides = useMemo(() => slidesFor(p), [p]);
  const [sel, setSel] = useState(0);
  const [live, setLive] = useState(false);
  const s = slides[sel];
  const flip = i % 2 === 1;

  return (
    <motion.article className={`pf-case${flip ? ' flip' : ''}${p.flow ? ' pf-lead' : ''}`} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, ease }}>
      <div className="pf-media">
        <div className="bw">
          <Chrome p={p} live={live && sel === 0} onLive={() => { setSel(0); setLive(true); }} onExpand={() => open(slides, sel)} />
          <div className="bw-body">
            {s.type === 'live' ? (
              live && p.embeddable ? (
                <LivePreview url={p.url} title={p.client} />
              ) : (
                <button type="button" className="bw-cover" onClick={() => (p.embeddable ? setLive(true) : open(slides, 0))} aria-label={p.embeddable ? `Load ${p.client} live site here` : `View ${p.client} site`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.cover} alt={`${p.client} website homepage`} loading="lazy" />
                  <span className="bw-play">{p.embeddable ? <><Icon name="eye" size={18} />Click to load the live site</> : <><Icon name="external" size={18} />View the live site</>}</span>
                </button>
              )
            ) : s.proof.kind === 'page' ? (
              <button type="button" className="bw-page" onClick={() => open(slides, sel)} aria-label={`Open ${s.proof.title} full page`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.proof.src} alt={s.proof.title} loading="lazy" />
                <span className="bw-hint"><Icon name="expand" size={15} />Hover to scroll · click to read it all</span>
              </button>
            ) : (
              <button type="button" className="bw-shot" onClick={() => open(slides, sel)} aria-label={`Enlarge ${s.proof.title}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.proof.src} alt={s.proof.title} loading="lazy" />
              </button>
            )}
          </div>
        </div>
        {slides.length > 1 && (
          <div className="pf-rail" role="tablist" aria-label={`${p.client} proof`}>
            {slides.map((x, k) => (
              <button key={k} type="button" role="tab" aria-selected={sel === k} onClick={() => setSel(k)} className="pf-thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.type === 'live' ? p.cover : x.proof.src} alt="" loading="lazy" />
                <span>{x.type === 'live' ? 'Live site' : x.proof.title}</span>
              </button>
            ))}
          </div>
        )}
        <p className="pf-cap">{s.type === 'live' ? (p.embeddable ? 'The real site, not a mock-up. Load it here, or open it in a new tab.' : `${p.urlNote ? p.urlNote + '. ' : ''}This site blocks previews inside other websites, so open it in a new tab.`) : s.proof.caption}</p>
      </div>

      <div className="pf-info">
        <p className="pf-badge"><Icon name="layers" size={15} />{proofLabel(p)}</p>
        <h3 className="h3">{p.client}</h3>
        <p className="pf-ind">{p.industry}</p>
        <p className="pf-role"><span>What we did</span>{p.role}</p>
        <p className="body">{p.summary}</p>
        <div className="chips pf-tags">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <div className="pf-btns">
          <a className="btn btn-sm" href={p.url} target="_blank" rel="noopener noreferrer">Visit live site<Icon name="external" size={16} className="ic" /></a>
          <button type="button" className="btn btn-sm btn-ghost" onClick={() => open(slides, 0)}>See all proof<Icon name="expand" size={16} className="ic" /></button>
          {caseForProject[p.id] && <Link href={`/work/${caseForProject[p.id]}`} className="btn btn-sm btn-ghost">Read the case study<Icon name="arrow" size={16} className="ic" /></Link>}
        </div>
      </div>

      {p.flow && (
        <div className="pf-flow t-navy">
          <div className="pf-flow-head">
            <p className="kicker">Custom n8n automation</p>
            <h4 className="h3">{p.flow.title}</h4>
            <p className="body">{p.flow.intro}</p>
          </div>
          <ol className="pf-steps">
            {p.flow.steps.map((st, k) => (
              <li key={st.k}><b><em>{String(k + 1).padStart(2, '0')}</em>{st.k}</b><span>{st.t}</span></li>
            ))}
          </ol>
        </div>
      )}
    </motion.article>
  );
}

/* ---------- standard project card ---------- */
function Card({ p, open }: { p: Project; open: (slides: Slide[], idx: number) => void }) {
  const slides = slidesFor(p);
  return (
    <motion.article className="pf-card" layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.5, ease }}>
      <div className="bw sm">
        <Chrome p={p} onExpand={() => open(slides, 0)} />
        <button type="button" className="bw-cover" onClick={() => open(slides, 0)} aria-label={`Preview ${p.client}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.cover} alt={`${p.client} website homepage`} loading="lazy" />
          <span className="bw-play">{p.embeddable ? <><Icon name="eye" size={17} />Preview live</> : <><Icon name="image" size={17} />View</>}</span>
        </button>
      </div>
      <div className="pf-card-meta">
        <div>
          <h3 className="h4">{p.client}</h3>
          <p className="pf-ind">{p.industry}</p>
        </div>
        <a className="pf-out" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.client} live site`}><Icon name="external" size={17} /></a>
      </div>
      <p className="pf-role sm"><span>What we did</span>{p.role}</p>
    </motion.article>
  );
}

export default function Portfolio() {
  const [f, setF] = useState<string>(ALL);
  const [lb, setLb] = useState<{ slides: Slide[]; idx: number } | null>(null);
  const open = useCallback((slides: Slide[], idx: number) => setLb({ slides, idx }), []);
  const close = useCallback(() => setLb(null), []);
  const setIdx = useCallback((i: number) => setLb((v) => (v ? { ...v, idx: i } : v)), []);

  const match = (p: Project) => f === ALL || p.tags.includes(f as Tag);
  const featured = projects.filter((p) => p.featured && match(p));
  const rest = projects.filter((p) => !p.featured && match(p));
  const count = (t: string) => (t === ALL ? projects.length : projects.filter((p) => p.tags.includes(t as Tag)).length);
  const proofs = projects.reduce((n, p) => n + p.proofs.length + 1, 0);

  return (
    <section className="sec pf t-light" aria-labelledby="pf-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="kicker">Client work</p>
            <h2 id="pf-h" className="h2">Real projects. Live links. <span className="soft">Click in and check.</span></h2>
          </div>
          <p className="lead">Every project below links to the real site. Most of them load right here, so you can scroll and click around without leaving the page. The screenshots come from inside the actual client accounts, with customer details blurred.</p>
        </div>

        <ul className="pf-stats" aria-label="At a glance">
          <li><b>{projects.length}</b><span>client projects</span></li>
          <li><b>{projects.length}</b><span>live links</span></li>
          <li><b>{proofs}</b><span>pieces of proof</span></li>
          <li><b>{projects.filter((p) => p.tags.includes('GoHighLevel')).length}</b><span>GoHighLevel builds</span></li>
        </ul>

        <div className="filters pf-filters" role="group" aria-label="Filter projects">
          {[ALL, ...TAGS].map((t) => (
            <button key={t} type="button" aria-pressed={f === t} onClick={() => setF(t)}>{t}<small>{count(t)}</small></button>
          ))}
        </div>

        {featured.length > 0 && (
          <>
            <p className="pf-group"><Icon name="star" size={15} />Projects with the most proof</p>
            <div className="pf-cases">
              {featured.map((p, i) => <Featured key={p.id} p={p} i={i} open={open} />)}
            </div>
          </>
        )}

        {rest.length > 0 && (
          <>
            <p className="pf-group"><Icon name="globe" size={15} />More live sites</p>
            <motion.div className="pf-grid" layout>
              <AnimatePresence mode="popLayout" initial={false}>
                {rest.map((p) => <Card key={p.id} p={p} open={open} />)}
              </AnimatePresence>
            </motion.div>
          </>
        )}
      </div>
      <Lightbox slides={lb?.slides ?? []} index={lb ? lb.idx : null} onClose={close} onIndex={setIdx} />
    </section>
  );
}
