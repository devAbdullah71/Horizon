import FinalCta from '@/components/home/FinalCta';
import { Link } from '@/components/providers/PageTransition';
import Icon from '@/components/ui/Icon';
import { bySlug, caseForProject, landingHref, type Landing } from '@/lib/landings';
import { projects } from '@/lib/portfolio';
import { bookHref, site } from '@/lib/site';

const KIND_LABEL = { service: 'Services', industry: 'Industries', case: 'Work' } as const;
const KIND_HREF = { service: '/services', industry: '/industries', case: '/work' } as const;

/** Shared layout for service, industry and case-study pages. Server-rendered for search engines. */
export default function LandingPage({ l }: { l: Landing }) {
  const url = `${site.url}${landingHref(l)}`;
  const proof = (l.proof ?? []).map((p) => ({ ...p, project: projects.find((x) => x.id === p.id)! })).filter((p) => p.project);
  const related = l.related.map(bySlug).filter(Boolean) as Landing[];

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
          { '@type': 'ListItem', position: 2, name: KIND_LABEL[l.kind], item: `${site.url}${KIND_HREF[l.kind]}` },
          { '@type': 'ListItem', position: 3, name: l.kicker === 'Case study' ? l.client?.name : l.kicker, item: url },
        ],
      },
      l.kind === 'case'
        ? { '@type': 'Article', headline: l.h1, description: l.metaDescription, url, author: { '@id': `${site.url}/#founder` }, publisher: { '@id': `${site.url}/#organization` }, about: l.client?.name }
        : { '@type': 'Service', name: l.metaTitle, description: l.metaDescription, url, provider: { '@id': `${site.url}/#organization` }, areaServed: ['GB', 'US'] },
      { '@type': 'FAQPage', mainEntity: l.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="phero t-light lp-hero" aria-labelledby="lp-h">
        <div className="phero-arc" aria-hidden />
        <div className="wrap">
          <nav className="lp-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden>/</span>
            <Link href={KIND_HREF[l.kind]}>{KIND_LABEL[l.kind]}</Link><span aria-hidden>/</span>
            <span aria-current="page">{l.kind === 'case' ? l.client?.name : l.kicker}</span>
          </nav>
          <p className="kicker">{l.kicker}</p>
          <h1 id="lp-h" className="h1">{l.h1}</h1>
          <p className="lead">{l.lead}</p>
          <div className="btns lp-btns">
            <Link href={bookHref()} className="btn">Book a free call<Icon name="arrow" size={18} className="ic" /></Link>
            {l.client ? (
              <a href={l.client.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Visit {l.client.name.split(':')[0]}<Icon name="external" size={17} className="ic" /></a>
            ) : (
              <Link href={`/contact?service=${encodeURIComponent(l.contactService)}`} className="btn btn-ghost">Send a message</Link>
            )}
          </div>
          {l.client && (
            <dl className="lp-facts">
              <div><dt>Client</dt><dd>{l.client.name}</dd></div>
              <div><dt>Industry</dt><dd>{l.client.industry}</dd></div>
              <div><dt>What we did</dt><dd>{l.client.role}</dd></div>
            </dl>
          )}
        </div>
      </section>

      <section className="sec t-mist" aria-labelledby="lp-p">
        <div className="wrap">
          <div className="sec-head stack">
            <p className="kicker">{l.kind === 'case' ? 'The brief' : 'The problem'}</p>
            <h2 id="lp-p" className="h2">{l.problemTitle}</h2>
          </div>
          <ul className="lp-problems">
            {l.problems.map((p) => <li key={p.t}><h3 className="h4">{p.t}</h3><p>{p.d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="sec t-light" aria-labelledby="lp-b">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="kicker">{l.kind === 'case' ? 'The build' : 'What we build'}</p>
              <h2 id="lp-b" className="h2">{l.buildTitle}</h2>
            </div>
            <p className="lead">{l.buildIntro}</p>
          </div>
          <ul className="lp-builds">
            {l.builds.map((b) => (
              <li key={b.t}><span className="lp-ic"><Icon name={b.icon} size={22} /></span><h3 className="h4">{b.t}</h3><p>{b.d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec t-navy lp-steps-sec" aria-labelledby="lp-s">
        <div className="wrap">
          <div className="sec-head stack">
            <p className="kicker">Step by step</p>
            <h2 id="lp-s" className="h2">{l.stepsTitle}</h2>
          </div>
          <ol className="lp-steps">
            {l.steps.map((s, i) => <li key={s.t}><b><em>{String(i + 1).padStart(2, '0')}</em>{s.t}</b><span>{s.d}</span></li>)}
          </ol>
        </div>
      </section>

      {l.results && (
        <section className="sec t-light" aria-labelledby="lp-r">
          <div className="wrap">
            <div className="sec-head stack">
              <p className="kicker">The outcome</p>
              <h2 id="lp-r" className="h2">What it does for {l.client?.name.split(':')[0]}.</h2>
            </div>
            <ul className="lp-results">{l.results.map((r) => <li key={r}><Icon name="check" size={18} className="ic" />{r}</li>)}</ul>
          </div>
        </section>
      )}

      {proof.length > 0 && (
        <section className={`sec ${l.results ? 't-mist' : 't-light'}`} aria-labelledby="lp-w">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="kicker">Real work</p>
                <h2 id="lp-w" className="h2">{l.kind === 'case' ? 'See it for yourself.' : 'Related projects.'}</h2>
              </div>
              <p className="lead">{l.kind === 'industry' ? 'Projects with the same building blocks this system uses. Open the live sites and judge the work yourself.' : 'Open the live sites, or see the screenshots and workflows on our Work page.'}</p>
            </div>
            <ul className="lp-proof">
              {proof.map(({ project: p, why }) => {
                const cs = caseForProject[p.id];
                const more = cs && !(l.kind === 'case' && l.slug === cs) ? `/work/${cs}` : '/work';
                return (
                  <li key={p.id}>
                    <a className="lp-shot" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.client} live site`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.cover} alt={`${p.client} website`} loading="lazy" />
                    </a>
                    <div>
                      <h3 className="h4">{p.client}</h3>
                      <p className="lp-why">{why}</p>
                      <p className="lp-links">
                        <a href={p.url} target="_blank" rel="noopener noreferrer" className="tlink">Live site<Icon name="external" size={15} className="ic" /></a>
                        <Link href={more} className="tlink">{more === '/work' ? 'See the proof' : 'Read the case study'}<Icon name="arrow" size={15} className="ic" /></Link>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <section className="sec t-light lp-faq" aria-labelledby="lp-f">
        <div className="wrap faq-grid">
          <div className="faq-side">
            <p className="kicker">Questions</p>
            <h2 id="lp-f" className="h2">Common questions.</h2>
            <p className="body">Anything else? Email <a href={`mailto:${site.email}`} className="tlink">{site.email}</a>.</p>
          </div>
          <div className="faq-list">
            {l.faqs.map((f) => (
              <details key={f.q} className="lp-qa">
                <summary>{f.q}<span className="faq-ic" aria-hidden><Icon name="plus" size={16} /></span></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="lp-related t-mist" aria-label="Related pages">
          <div className="wrap">
            <p className="kicker">Keep exploring</p>
            <ul>
              {related.map((r) => (
                <li key={r.slug}><Link href={landingHref(r)}><span>{r.kind === 'case' ? 'Case study' : r.kind === 'industry' ? 'Industry' : 'Service'}</span>{r.kind === 'case' ? r.client?.name : r.kicker}<Icon name="arrow" size={17} className="ic" /></Link></li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FinalCta title={l.ctaTitle} />
    </>
  );
}
