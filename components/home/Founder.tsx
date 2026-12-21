import { Link } from '@/components/providers/PageTransition';
import Icon from '@/components/ui/Icon';
import SplitReveal from '@/components/ui/SplitReveal';
import { founder } from '@/lib/content';
import { site } from '@/lib/site';

/** Founder split. The photo and biography are reserved slots until the real ones are added in lib/site.ts. */
export default function Founder({ more = true }: { more?: boolean }) {
  const f = site.founder;
  return (
    <section className="sec t-light" id="founder" aria-labelledby="fd-h">
      <div className="wrap fd-grid">
        <div>
          <div className="fd-photo">
            {f.photo
              // eslint-disable-next-line @next/next/no-img-element
              ? <img src={f.photo} alt={`${f.name}, ${f.role}`} />
              : <span className="ph"><Icon name="image" size={30} className="ic" />Founder photo<br />(reserved, add in lib/site.ts)</span>}
          </div>
          <div className="fd-name"><b>{f.name}</b><span>{f.role}</span></div>
        </div>
        <div>
          <p className="kicker">{founder.eyebrow}</p>
          <SplitReveal id="fd-h" className="h2" type="lines">{founder.titleA} We build the system behind them.</SplitReveal>
          <p className="lead" style={{ marginTop: 22 }}>{founder.intro}</p>
          {f.bio ? <p className="body" style={{ marginTop: 18 }}>{f.bio}</p> : <p className="fd-bio-ph">Founder biography: reserved space for {f.name}’s own words.</p>}
          <ul className="fd-cards">
            {founder.cards.map((c) => (
              <li key={c.title}><Icon name={c.icon} size={22} className="ic" /><h3 className="h4">{c.title}</h3><p>{c.body}</p></li>
            ))}
          </ul>
          {more && <p style={{ marginTop: 28 }}><Link href="/about" className="tlink">More about Horizon<Icon name="arrow" size={17} className="ic" /></Link></p>}
        </div>
      </div>
    </section>
  );
}
