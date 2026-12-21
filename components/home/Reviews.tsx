import Icon from '@/components/ui/Icon';
import { promises, reviewList, reviewVideo, reviews } from '@/lib/content';

/**
 * Reviews. Shows real, permitted client reviews from lib/content.ts once added.
 * Until then it shows Horizon's promises, never invented quotes.
 */
export default function Reviews() {
  const hasReviews = reviewList.length > 0 || !!reviewVideo;
  return (
    <section className="sec t-mist" id="reviews" aria-labelledby="rv-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="kicker">{hasReviews ? 'Client reviews' : reviews.eyebrow}</p>
            <h2 id="rv-h" className="h2">{hasReviews ? 'Don’t take our word for it.' : reviews.titleA}</h2>
          </div>
          {!hasReviews && <p className="lead">{reviews.body}</p>}
        </div>
        {hasReviews ? (
          <div className="rv-grid">
            {reviewVideo && <div className="rv-slot video"><video src={reviewVideo} controls preload="metadata" style={{ width: '100%', borderRadius: 20 }} /></div>}
            {reviewList.slice(0, 4).map((r) => (
              <figure key={r.name} className="rv-quote">
                <blockquote style={{ margin: 0, fontSize: 18 }}>“{r.quote}”</blockquote>
                <figcaption className="small" style={{ marginTop: 14 }}><b>{r.name}</b>{r.company ? `, ${r.company}` : ''}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <ul className="pr-grid">
            {promises.map((p) => (
              <li key={p.title} className="pr-card">
                <Icon name={p.icon} size={22} className="ic" />
                <h3 className="h4">{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
