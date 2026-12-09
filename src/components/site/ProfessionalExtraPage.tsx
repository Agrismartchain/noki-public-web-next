"use client";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { useSiteLanguage } from "@/components/site/LanguageProvider";
import { SITE_COPY } from "@/components/site/content";
import { ACADEMY_COPY, ADS_COPY } from "@/components/site/professionalExtrasContent";
import { localizedPath } from "@/lib/seo/i18n";

type ProfessionalExtraPageProps = {
  page: "ads" | "academy";
};

export function ProfessionalExtraPage({ page }: ProfessionalExtraPageProps) {
  const { language, setLanguage, direction } = useSiteLanguage();
  const nav = SITE_COPY[language].nav;
  const copy = page === "ads" ? ADS_COPY[language] : ACADEMY_COPY[language];

  const links = [
    { key: "home", label: nav.home, href: localizedPath(language) },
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
        primaryCta={{ label: nav.login, href: localizedPath(language, "/login") }}
      />
      <main className="site-main noki-corporate-main" dir={direction}>
        <h6>{copy.kicker}</h6>
        <h1>{copy.title}</h1>
        <p>{copy.intro}</p>
        <ul>
          {copy.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <a className="noki-corporate-cta" href={localizedPath(language, copy.ctaHref)}>
          {copy.ctaLabel} →
        </a>
      </main>
      <Footer language={language} />
    </div>
  );
}
