import Reveal from '@/components/ui/Reveal';
import SplitReveal from '@/components/ui/SplitReveal';
import { capabilities } from '@/lib/content';

/** One slow platform marquee, then the full toolset as ruled lists (for the technical reader). */
export default function Capabilities() {
  const row = [...capabilities.platforms, ...capabilities.platforms];
  return (
    <section className="sec t-light" id="capabilities" aria-labelledby="caps-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="kicker">Under the hood</p>
            <SplitReveal id="caps-h" className="h2" type="lines">The tools behind it, for the technically curious.</SplitReveal>
          </div>
          <p className="lead">{capabilities.body}</p>
        </div>
      </div>
      <div className="marquee" aria-label={`Platforms: ${capabilities.platforms.join(', ')}`}>
        <div className="marquee-track" aria-hidden>{row.map((p, i) => <span key={i}>{p}</span>)}</div>
      </div>
      <div className="wrap">
        <Reveal className="caps-grid" y={18} stagger={0.05}>
          {capabilities.groups.map((g) => (
            <div key={g.name} className="caps-g">
              <h3>{g.name}</h3>
              <dl>{g.items.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
