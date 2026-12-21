import { Link } from '@/components/providers/PageTransition';
import Icon from '@/components/ui/Icon';
import Reveal from '@/components/ui/Reveal';
import SplitReveal from '@/components/ui/SplitReveal';
import { ways } from '@/lib/content';
import { bookHref } from '@/lib/site';

/** Two ways to work, side by side as one comparison, then what's included either way. */
export default function Ways() {
  return (
    <section className="sec t-light" id="ways" aria-labelledby="ways-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="kicker">Ways to work together</p>
            <SplitReveal id="ways-h" className="h2" type="lines">Start fresh, or fix what you’ve got.</SplitReveal>
          </div>
          <p className="lead">{ways.body}</p>
        </div>
        <div className="ways-cmp">
          {ways.options.map((o, i) => (
            <div key={o.title} className={`ways-col${i === 0 ? ' feature' : ''}`}>
              <span className="ways-tag">{o.tag}</span>
              <h3 className="h3">{o.title}</h3>
              <p className="ways-who">{o.who}</p>
              <ul className="ways-pts">{o.points.map((p) => <li key={p}><Icon name="check" size={18} className="ic" />{p}</li>)}</ul>
              <div className="ways-price">
                <b>{o.price}</b>
                <Link href={bookHref()} className={i === 0 ? 'btn btn-white btn-sm' : 'btn btn-sm'}>Talk it through</Link>
              </div>
            </div>
          ))}
        </div>
        <div className="ways-get">
          <h3 className="h3">Either way, it’s built, tested and handed over.</h3>
          <Reveal as="ol" y={14} stagger={0.05}>
            {ways.get.map((g) => <li key={g.title}><Icon name={g.icon} size={20} className="gi" />{g.title}</li>)}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
