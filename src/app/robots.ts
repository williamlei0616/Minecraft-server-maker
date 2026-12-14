// /robots.txt: everything may be crawled; the sitemap says where the pages are.
import type { MetadataRoute } from 'next';
import { BASE, SITE_URL } from '@/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}${BASE}/sitemap.xml`,
  };
}
