// Everything that depends on where the site is published or on optional services.
// All of it comes from build-time environment variables (set as repository variables in the
// deploy workflow); with none set the site has no analytics and no hosting suggestion.
//
// Next.js only inlines `process.env.NEXT_PUBLIC_X` when it is written out in full, so each
// variable is read on its own line here and nowhere else.
const clean = (value: string | undefined): string => (value ?? '').trim();

/** Where the site is served from (a Pages subpath, or empty). */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Public address without a trailing slash. Set NEXT_PUBLIC_SITE_URL once a custom domain exists. */
export const SITE_URL = (
  clean(process.env.NEXT_PUBLIC_SITE_URL) || 'https://mc-server-maker-wlei.web.app'
).replace(/\/+$/, '');

/** Where people can report a problem (also named on the privacy page). */
export const ISSUES_URL = 'https://github.com/williamlei0616/Minecraft-server-maker/issues';

/** Full public address of a path on this site, for canonical links, the sitemap and structured data. */
export const absoluteUrl = (path: string): string => `${SITE_URL}${BASE}${path}`;

/**
 * Optional, cookie-free visit counting. Either one may be set; Cloudflare wins if both are.
 *   NEXT_PUBLIC_CF_ANALYTICS_TOKEN  Cloudflare Web Analytics (free)
 *   NEXT_PUBLIC_PLAUSIBLE_DOMAIN    Plausible (paid or self-hosted), e.g. "example.com"
 */
export const ANALYTICS = {
  cloudflareToken: clean(process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN),
  plausibleDomain: clean(process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN),
};
export const analyticsEnabled = (): boolean =>
  Boolean(ANALYTICS.cloudflareToken || ANALYTICS.plausibleDomain);

/**
 * Optional "a hosted server stays online for you" suggestion.
 *   NEXT_PUBLIC_HOSTING_URL   the (affiliate) link; an https URL, otherwise nothing is shown
 *   NEXT_PUBLIC_HOSTING_NAME  the provider's name, shown to the reader
 */
export function hostingOffer(
  url: string | undefined = process.env.NEXT_PUBLIC_HOSTING_URL,
  name: string | undefined = process.env.NEXT_PUBLIC_HOSTING_NAME,
): { url: string; name: string } | null {
  const href = clean(url);
  const label = clean(name);
  if (!href || !label) return null;
  try {
    if (new URL(href).protocol !== 'https:') return null;
  } catch {
    return null;
  }
  return { url: href, name: label };
}
