// Optional visit counting, off unless a provider is configured (see src/site.ts). Both choices
// set no cookies and keep no per-visitor profile, so no consent banner is needed for them.
import Script from 'next/script';
import { ANALYTICS } from '@/site';

export function Analytics() {
  if (ANALYTICS.cloudflareToken) {
    return (
      <Script
        defer
        src="https://static.cloudflareinsights.com/beacon.min.js"
        data-cf-beacon={JSON.stringify({ token: ANALYTICS.cloudflareToken })}
        strategy="afterInteractive"
      />
    );
  }
  if (ANALYTICS.plausibleDomain) {
    return (
      <Script
        defer
        src="https://plausible.io/js/script.js"
        data-domain={ANALYTICS.plausibleDomain}
        strategy="afterInteractive"
      />
    );
  }
  return null;
}
