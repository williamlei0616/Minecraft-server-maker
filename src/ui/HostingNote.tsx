'use client';

// An optional, clearly labelled suggestion of a paid hosting provider. Renders nothing unless a
// provider is configured at build time (see src/site.ts), so a fork of this site shows no ads.
import { useI18n } from '@/i18n/I18n';
import { hostingOffer } from '@/site';

// Read once, here: Next.js inlines the NEXT_PUBLIC_* values at build time.
const OFFER = hostingOffer();

export function HostingNote() {
  const { m, t } = useI18n();
  if (!OFFER) return null;
  return (
    <section className="hosting" aria-labelledby="hosting-title">
      <h3 id="hosting-title">{m.hosting.title}</h3>
      <p>{m.hosting.text}</p>
      <p>
        <a href={OFFER.url} target="_blank" rel="sponsored noopener noreferrer">
          {t(m.hosting.link, { name: OFFER.name })}
        </a>
      </p>
      <p className="disclosure">{m.hosting.disclosure}</p>
    </section>
  );
}
