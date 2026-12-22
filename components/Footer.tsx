import { Link } from '@/components/providers/PageTransition';
import { Logo } from '@/components/ui/Logo';
import { landingHref, ofKind } from '@/lib/landings';
import { bookHref, site } from '@/lib/site';

export default function Footer() {
  const socials = site.socials.filter((s) => s.href);
  return (
    <footer className="foot t-navy">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Logo />
            <p className="foot-tag">GoHighLevel systems, AI follow-up, websites and ads, built so every lead gets answered.</p>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              {ofKind('service').map((l) => <li key={l.slug}><Link href={landingHref(l)}>{l.kicker}</Link></li>)}
              <li><Link href="/services">All services</Link></li>
            </ul>
          </div>
          <div>
            <h3>Industries</h3>
            <ul>
              {ofKind('industry').map((l) => <li key={l.slug}><Link href={landingHref(l)}>{l.kicker.replace(/^For /, '').replace(/^./, (c) => c.toUpperCase())}</Link></li>)}
              <li><Link href="/industries">All industries</Link></li>
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li><Link href="/#how">How it works</Link></li>
              <li><Link href="/work">Work</Link></li>
              {ofKind('case').map((l) => <li key={l.slug}><Link href={landingHref(l)}>{l.client?.name.split(':')[0]} case study</Link></li>)}
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3>Get in touch</h3>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><Link href={bookHref()}>Book a free call</Link></li>
              {socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="foot-bot">
          <span>© {new Date().getFullYear()} Horizon Technovations. All rights reserved.</span>
          <span>Built inside GoHighLevel, owned by you.</span>
        </div>
      </div>
    </footer>
  );
}
