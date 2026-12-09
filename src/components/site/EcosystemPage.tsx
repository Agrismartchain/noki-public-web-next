"use client";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { useSiteLanguage } from "@/components/site/LanguageProvider";
import { SITE_COPY } from "@/components/site/content";
import { ECOSYSTEM_COPY, type EcosystemNode } from "@/components/site/ecosystemContent";
import { localizedPath, type LocalizedRoute } from "@/lib/seo/i18n";

export function EcosystemPage() {
  const { language, setLanguage, direction } = useSiteLanguage();
  const nav = SITE_COPY[language].nav;
  const copy = ECOSYSTEM_COPY[language];

  const links = [
    { key: "home", label: nav.home, href: localizedPath(language) },
    { key: "services", label: nav.services, href: localizedPath(language, "/services") },
    { key: "professional", label: nav.about, href: localizedPath(language, "/professionnel") },
    { key: "contact", label: nav.contact, href: localizedPath(language, "/contact") },
  ];

  const nodes: EcosystemNode[] = [
    copy.consumer,
    copy.drivers,
    copy.restaurants,
    copy.supermarkets,
    copy.pharmacies,
    copy.marketplace,
    copy.codMerchants,
    copy.advertising,
    copy.assistance,
    copy.academy,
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
      <main className="site-main noki-ecosystem-main" dir={direction}>
        <section className="noki-hub" aria-labelledby="noki-ecosystem-title">
          <h6>{copy.kicker}</h6>
          <h1 id="noki-ecosystem-title">{copy.title}</h1>
          <p>{copy.intro}</p>

          <div className="noki-hub-grid">
            {nodes.map((node) => (
              <div className="noki-hub-card" key={node.title}>
                <h3>{node.title}</h3>
                <p>{node.body}</p>
                {node.href && node.linkLabel ? (
                  <a href={localizedPath(language, node.href as LocalizedRoute)}>{node.linkLabel} →</a>
                ) : null}
              </div>
            ))}
          </div>

          <p className="noki-hub-note">{copy.closing}</p>
        </section>
      </main>
      <Footer language={language} />
    </div>
  );
}
