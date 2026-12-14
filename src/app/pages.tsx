// What each route renders, per language. The route files are thin wrappers around these.
import type { Metadata } from 'next';
import { I18nProvider } from '@/i18n/I18n';
import { LOCALE_INFO, getMessages, pagePath, type Locale, type Page } from '@/i18n';
import { languageUrls } from '@/seo';
import { absoluteUrl } from '@/site';
import { Builder } from '@/ui/Builder';
import { Help } from '@/ui/Help';
import { Privacy } from '@/ui/Privacy';

/** Open Graph wants language_TERRITORY, not the BCP 47 tag the page itself uses. */
const OG_LOCALE: Record<Locale, string> = { en: 'en_US', 'zh-hant': 'zh_TW' };

export function metaFor(locale: Locale, page: Page): Metadata {
  const meta = getMessages(locale).meta;
  const text = {
    home: { title: meta.title, description: meta.description },
    help: { title: meta.helpTitle, description: meta.helpDescription },
    privacy: { title: meta.privacyTitle, description: meta.privacyDescription },
  }[page];
  const url = absoluteUrl(pagePath(locale, page));
  return {
    ...text,
    alternates: { canonical: url, languages: languageUrls(page) },
    openGraph: {
      type: 'website',
      url,
      siteName: getMessages(locale).site.name,
      locale: OG_LOCALE[locale],
      ...text,
    },
    twitter: { card: 'summary', ...text },
  };
}

/** Structured data for search engines: this is a free web app. */
function webApplicationJsonLd(locale: Locale) {
  const m = getMessages(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: m.site.name,
    description: m.meta.description,
    url: absoluteUrl(pagePath(locale, 'home')),
    inLanguage: LOCALE_INFO[locale].htmlLang,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Windows, macOS, Linux',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
}

/** `<` is escaped so no text inside the data can close the script tag. */
const jsonLdText = (data: unknown): string => JSON.stringify(data).replace(/</g, '\u003c');

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <I18nProvider locale={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdText(webApplicationJsonLd(locale)) }}
      />
      <Builder />
    </I18nProvider>
  );
}

export function HelpPage({ locale }: { locale: Locale }) {
  return (
    <I18nProvider locale={locale}>
      <Help />
    </I18nProvider>
  );
}

export function PrivacyPage({ locale }: { locale: Locale }) {
  return (
    <I18nProvider locale={locale}>
      <Privacy />
    </I18nProvider>
  );
}
