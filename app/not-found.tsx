import { Link } from '@/components/providers/PageTransition';

export default function NotFound() {
  return (
    <section className="nf t-light">
      <div className="wrap">
        <h1 className="h1">This page has gone past the horizon.</h1>
        <p className="lead" style={{ margin: '22px auto 0' }}>It doesn’t exist or has moved.</p>
        <div className="btns"><Link href="/" className="btn">Back to home</Link><Link href="/contact" className="btn btn-ghost">Contact us</Link></div>
      </div>
    </section>
  );
}
