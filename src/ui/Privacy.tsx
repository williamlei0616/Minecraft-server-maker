'use client';

// The privacy page: what the site stores, what the host sees, and what it never does.
// The visit-counting section only appears in builds where counting is actually turned on.
import { useI18n } from '@/i18n/I18n';
import { ISSUES_URL, analyticsEnabled } from '@/site';
import { LangNotice, SiteFooter, SiteHeader } from './shell';

export function Privacy() {
  const { m, rich } = useI18n();
  const links = {
    issues: (c: string) => (
      <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer">
        {c}
      </a>
    ),
  };
  // Visit counting goes just before the contact section, which is last.
  const sections = [...m.privacy.sections];
  if (analyticsEnabled()) sections.splice(sections.length - 1, 0, m.privacy.analytics);

  return (
    <>
      <SiteHeader page="privacy" />
      <LangNotice page="privacy" />
      <main className="helpmain">
        <div className="sheet helpsheet">
          <div className="intro">
            <h2>{m.site.privacy}</h2>
            <p>{m.privacy.intro}</p>
          </div>
          {sections.map((section, i) => (
            <section className="topic" key={i} aria-labelledby={`p-${i}`}>
              <h3 id={`p-${i}`}>{section.title}</h3>
              {section.body.map((p, j) => (
                <p key={j}>{rich(p, {}, links)}</p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
