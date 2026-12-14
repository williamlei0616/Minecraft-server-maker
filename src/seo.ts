// Addresses shared by the page metadata and the sitemap.
import { LOCALES, LOCALE_INFO, pagePath, type Page } from '@/i18n';
import { absoluteUrl } from '@/site';

/** The address of every language's copy of a page, keyed by hreflang (plus x-default = English). */
export function languageUrls(page: Page): Record<string, string> {
  const urls: Record<string, string> = {};
  for (const l of LOCALES) urls[LOCALE_INFO[l].htmlLang] = absoluteUrl(pagePath(l, page));
  urls['x-default'] = absoluteUrl(pagePath('en', page));
  return urls;
}
