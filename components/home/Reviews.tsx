import Icon from '@/components/ui/Icon';
import { reviewList, reviewVideo, reviews } from '@/lib/content';

/**
 * Client reviews. Until real, permitted reviews are added to lib/content.ts
 * this shows clearly labelled empty slots, never invented quotes.
 */
export default function Reviews() {
  return (
    <section className="sec t-mist" id="reviews" aria-labelledby="rv-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="kicker">{reviews.eyebrow}</p>
            <h2 id="rv-h" className="h2">Don’t take our word for it.</h2>
          </div>
          <p className="lead">{reviews.body}</p>
        </div>
        <div className="rv-grid">
          {reviewVideo
            ? <div className="rv-slot video"><video src={reviewVideo} controls preload="metadata" style={{ width: '100%', borderRadius: 20 }} /></div>
            : <div className="rv-slot video"><span className="rv-play"><Icon name="play" size={26} /></span><p><b>Video review</b><br />Reserved for a client video</p></div>}
          {reviewList.length > 0
            ? reviewList.slice(0, 2).map((r) => (
                <figure key={r.name} className="rv-quote">
                  <blockquote style={{ margin: 0, fontSize: 18 }}>“{r.quote}”</blockquote>
                  <figcaption className="small" style={{ marginTop: 14 }}><b>{r.name}</b>{r.company ? `, ${r.company}` : ''}</figcaption>
                </figure>
              ))
            : [0, 1].map((k) => (
                <div key={k} className="rv-slot">
                  <div className="rv-stars" aria-hidden>{[0, 1, 2, 3, 4].map((s) => <Icon key={s} name="star" size={18} />)}</div>
                  <div className="rv-lines" aria-hidden><i /><i /><i /></div>
                  <p style={{ margin: 0 }}><b>Written review</b>, reserved for a client</p>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
