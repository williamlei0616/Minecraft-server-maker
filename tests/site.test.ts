import { describe, expect, it } from 'vitest';
import { LOCALES, PAGES, pagePath } from '@/i18n';
import { languageUrls } from '@/seo';
import { absoluteUrl, hostingOffer } from '@/site';
import sitemap from '../src/app/sitemap';
import robots from '../src/app/robots';

describe('sitemap and robots', () => {
  it('lists every page in every language, each with its translations and x-default', () => {
    const entries = sitemap();
    expect(entries).toHaveLength(PAGES.length * LOCALES.length);
    for (const e of entries) {
      expect(e.url).toMatch(/^https:\/\/.+\/$/);
      expect(Object.keys(e.alternates?.languages ?? {}).sort()).toEqual(
        ['en', 'x-default', 'zh-Hant'].sort(),
      );
    }
    expect(entries.map((e) => e.url)).toContain(absoluteUrl(pagePath('zh-hant', 'privacy')));
  });

  it('x-default is the English page', () => {
    expect(languageUrls('help')['x-default']).toBe(absoluteUrl('/help/'));
    expect(languageUrls('help')['zh-Hant']).toBe(absoluteUrl('/zh-hant/help/'));
  });

  it('robots allows crawling and points at the sitemap', () => {
    const r = robots();
    expect(r.rules).toEqual({ userAgent: '*', allow: '/' });
    expect(r.sitemap).toBe(absoluteUrl('/sitemap.xml'));
  });
});

describe('hosting suggestion', () => {
  it('shows nothing unless there is an https link and a name', () => {
    expect(hostingOffer(undefined, undefined)).toBeNull();
    expect(hostingOffer('https://host.example/?ref=1', '')).toBeNull();
    expect(hostingOffer('', 'Host')).toBeNull();
    expect(hostingOffer('http://host.example', 'Host')).toBeNull();
    expect(hostingOffer('javascript:alert(1)', 'Host')).toBeNull();
    expect(hostingOffer('not a url', 'Host')).toBeNull();
  });

  it('returns the trimmed link and name', () => {
    expect(hostingOffer(' https://host.example/?ref=1 ', ' Host ')).toEqual({
      url: 'https://host.example/?ref=1',
      name: 'Host',
    });
  });
});
