import type { MetadataRoute } from 'next';
import { landingHref, landings } from '@/lib/landings';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const core = ['', '/about', '/services', '/work', '/industries', '/contact'].map((p) => ({ url: `${site.url}${p}`, lastModified: now, priority: p === '' ? 1 : 0.8 }));
  return [...core, ...landings.map((l) => ({ url: `${site.url}${landingHref(l)}`, lastModified: now, priority: 0.7 }))];
}
