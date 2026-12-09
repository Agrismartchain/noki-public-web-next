"use client";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { useSiteLanguage } from "@/components/site/LanguageProvider";
import { SITE_COPY } from "@/components/site/content";
import { SITE_FAQ } from "@/components/site/siteFaq";
import { localizedPath } from "@/lib/seo/i18n";

// Ecosystem-level FAQ page: a plain, fully server-rendered Q&A list (no
// accordion, no client-side toggle) so every answer is present in the
// initial HTML for search engines and AI assistants to read and quote
// directly -- the one requirement GEO/AEO content needs that a
// collapsed/hidden accordion would undermine.
export function FaqPage() {
  const { language, setLanguage, direction } = useSiteLanguage();
  const nav = SITE_COPY[language].nav;
  const faq = SITE_FAQ[language];

  const links = [
    { key: "home", label: nav.home, href: localizedPath(language) },
    { key: "download", label: nav.cta, href: localizedPath(language, "/telecharger") },
    { key: "professional", label: nav.about, href: localizedPath(language, "/professionnel") },
    { key: "contact", label: nav.contact, href: localizedPath(language, "/contact") },
  ];

  return (
    <div className="site-shell" id="top">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        brandHref={localizedPath(language)}
        links={links}
        primaryCta={{ label: nav.cta, href: localizedPath(language, "/telecharger") }}
        secondaryCta={{ label: nav.login, href: localizedPath(language, "/login") }}
      />
      <main className="site-main noki-faq-main" dir={direction}>
        <section className="noki-faq-section">
          <p className="noki-faq-kicker">{faq.kicker}</p>
          <h1 className="noki-faq-title">{faq.title}</h1>
          <dl className="noki-faq-list">
            {faq.items.map((item) => (
              <div className="noki-faq-item" key={item.q}>
                <dt className="noki-faq-question">{item.q}</dt>
                <dd className="noki-faq-answer">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Footer language={language} />
    </div>
  );
}
