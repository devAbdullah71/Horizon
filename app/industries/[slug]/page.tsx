import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LandingPage from '@/components/seo/LandingPage';
import { bySlug, landingHref, ofKind } from '@/lib/landings';

export const dynamicParams = false;
export function generateStaticParams() {
  return ofKind('industry').map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const l = bySlug((await params).slug);
  if (!l || l.kind !== 'industry') return {};
  return { title: l.metaTitle, description: l.metaDescription, alternates: { canonical: landingHref(l) }, openGraph: { title: l.metaTitle, description: l.metaDescription, url: landingHref(l) } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const l = bySlug((await params).slug);
  if (!l || l.kind !== 'industry') notFound();
  return <LandingPage l={l} />;
}
