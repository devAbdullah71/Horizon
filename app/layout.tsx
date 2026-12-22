import type { Metadata, Viewport } from 'next';
import { Archivo, Geist } from 'next/font/google';
import './globals.css';
import Footer from '@/components/Footer';
import Nav from '@/components/nav/Nav';
import { PageTransitionProvider } from '@/components/providers/PageTransition';
import SmoothScroll from '@/components/providers/SmoothScroll';
import { site } from '@/lib/site';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });
const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Horizon Technovations | GoHighLevel CRM, AI Automation & Websites', template: '%s | Horizon Technovations' },
  description: site.description,
  applicationName: site.legalName,
  authors: [{ name: site.founder.name, url: site.founder.linkedin }],
  creator: site.founder.name,
  openGraph: { type: 'website', siteName: site.legalName, title: 'Horizon Technovations | Never lose another lead.', description: site.description, url: site.url, locale: 'en_GB' },
  twitter: { card: 'summary_large_image', title: site.legalName, description: site.description },
  alternates: { canonical: '/' },
  verification: { google: 'jcaEY9BqlCShjTmj6-oFfS2XvCYzmofkoqk2j_kJtdk' },
};
export const viewport: Viewport = { themeColor: '#FFFFFF', colorScheme: 'light' };

/** Tells search engines who the business is and who founded it. */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${site.url}/#organization`,
      name: site.legalName,
      alternateName: site.name,
      url: site.url,
      logo: `${site.url}/icon.svg`,
      image: `${site.url}/founder.jpg`,
      email: site.email,
      description: site.description,
      areaServed: ['GB', 'US'],
      knowsAbout: ['GoHighLevel', 'CRM implementation', 'Marketing automation', 'AI receptionist', 'n8n automation', 'Website development', 'Sales funnels', 'Lead follow-up'],
      founder: { '@id': `${site.url}/#founder` },
      sameAs: [site.founder.linkedin],
    },
    {
      '@type': 'Person',
      '@id': `${site.url}/#founder`,
      name: site.founder.name,
      jobTitle: 'Founder',
      image: `${site.url}/founder.jpg`,
      url: `${site.url}/about`,
      email: site.email,
      worksFor: { '@id': `${site.url}/#organization` },
      sameAs: [site.founder.linkedin],
    },
    { '@type': 'WebSite', '@id': `${site.url}/#website`, name: site.legalName, alternateName: site.name, url: site.url, publisher: { '@id': `${site.url}/#organization` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${geist.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SmoothScroll>
          <PageTransitionProvider>
            <Nav />
            <main id="main" tabIndex={-1}>{children}</main>
            <Footer />
          </PageTransitionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
