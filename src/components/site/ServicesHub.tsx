"use client";

import Image from "next/image";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { useSiteLanguage } from "@/components/site/LanguageProvider";
import { SITE_COPY } from "@/components/site/content";
import { SERVICES_COPY, SERVICE_SLUGS } from "@/components/site/servicesContent";
import { localizedPath, type LocalizedRoute } from "@/lib/seo/i18n";

export function ServicesHub() {
  const { language, setLanguage, direction } = useSiteLanguage();
  const nav = SITE_COPY[language].nav;
  const copy = SERVICES_COPY[language];

  const links = [
    { key: "home", label: nav.home, href: localizedPath(language) },
    { key: "ecosystem", label: nav.about, href: localizedPath(language, "/ecosysteme") },
    { key: "contact", label: nav.contact, href: localizedPath(language, "/contact") },
  ];

  const cards = SERVICE_SLUGS.map((slug) => ({
    key: slug,
    title: copy.items[slug].title,
    desc: copy.items[slug].definition,
    href: localizedPath(language, `/services/${slug}` as LocalizedRoute),
  }));

  return (
    <div className="site-shell" id="top">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        brandHref={localizedPath(language)}
        links={links}
        primaryCta={{ label: copy.downloadCta, href: localizedPath(language, "/telecharger") }}
        secondaryCta={{ label: nav.login, href: localizedPath(language, "/login") }}
      />
      <main className="site-main">
        <section className="noki-hub" aria-labelledby="noki-services-hub-title" dir={direction}>
          <div className="noki-hub-banner">
            <Image src="/assets/hero/hero-taxi-mobilite.webp" alt="" width={1672} height={941} unoptimized />
          </div>
          <h6>{copy.hubKicker}</h6>
          <h1 id="noki-services-hub-title">{copy.hubTitle}</h1>
          <p>{copy.hubBody}</p>

          <div className="noki-hub-grid">
            {cards.map((card) => (
              <a className="noki-hub-card" href={card.href} key={card.key}>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <span>{copy.downloadCta} →</span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer language={language} />
    </div>
  );
}
