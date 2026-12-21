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
  title: { default: 'Horizon | Never lose another lead. GoHighLevel, AI follow-up & websites', template: '%s | Horizon' },
  description: site.description,
  openGraph: { type: 'website', siteName: 'Horizon', title: 'Horizon | Never lose another lead.', description: site.description, url: site.url },
  twitter: { card: 'summary_large_image', title: 'Horizon', description: site.description },
  alternates: { canonical: '/' },
};
export const viewport: Viewport = { themeColor: '#FFFFFF', colorScheme: 'light' };

const jsonLd = { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Horizon', url: site.url, email: site.email, founder: { '@type': 'Person', name: site.founder.name }, description: site.description };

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
