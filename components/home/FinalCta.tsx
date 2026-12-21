import dynamic from 'next/dynamic';
import { Link } from '@/components/providers/PageTransition';
import Icon from '@/components/ui/Icon';
import SplitReveal from '@/components/ui/SplitReveal';
import { bookHref, site } from '@/lib/site';

const HorizonGlow = dynamic(() => import('@/components/three/HorizonGlow'));

export default function FinalCta({ title = 'Let’s stop the leaks.', body = 'On a free 30-minute call we’ll look at where your leads drop off and what it would take to fix it. No obligation, and you’ll leave with a clear plan either way.' }: { title?: string; body?: string }) {
  return (
    <section className="cta t-navy" aria-labelledby="cta-h">
      <HorizonGlow />
      <div className="wrap">
        <SplitReveal id="cta-h" as="h2" className="h1" type="lines">{title}</SplitReveal>
        <p className="lead">{body}</p>
        <div className="btns">
          <Link href={bookHref()} className="btn btn-white">Book a free call<Icon name="arrow" size={18} className="ic" /></Link>
          <Link href="/contact" className="btn btn-ghost">Send a message</Link>
        </div>
        <p className="cta-note">Or email <a href={`mailto:${site.email}`}>{site.email}</a></p>
      </div>
    </section>
  );
}
