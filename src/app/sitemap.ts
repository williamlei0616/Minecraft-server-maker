// /sitemap.xml: every page in every language, each listing its translations.
import type { MetadataRoute } from 'next';
import { LOCALES, PAGES, pagePath } from '@/i18n';
import { languageUrls } from '@/seo';
import { absoluteUrl } from '@/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) =>
    LOCALES.map((locale) => ({
      url: absoluteUrl(pagePath(locale, page)),
      alternates: { languages: languageUrls(page) },
      priority: page === 'home' ? 1 : 0.5,
    })),
  );
}
