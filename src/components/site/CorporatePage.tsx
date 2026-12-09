"use client";

import type { ReactNode } from "react";

import Link from "next/link";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { useSiteLanguage } from "@/components/site/LanguageProvider";
import { SITE_COPY } from "@/components/site/content";
import { ABOUT_COPY, NEWS_COPY, PRESS_COPY } from "@/components/site/corporateContent";
import { localizedPath } from "@/lib/seo/i18n";

type CorporatePageProps = {
  page: "about" | "press" | "news";
};

function Shell({ children }: { children: ReactNode }) {
  const { language, setLanguage, direction } = useSiteLanguage();
  const nav = SITE_COPY[language].nav;

  const links = [
    { key: "home", label: nav.home, href: localizedPath(language) },
    { key: "ecosystem", label: nav.about, href: localizedPath(language, "/ecosysteme") },
    { key: "press", label: nav.contact, href: localizedPath(language, "/presse") },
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
      <main className="site-main noki-corporate-main" dir={direction}>
        {children}
      </main>
      <Footer language={language} />
    </div>
  );
}

export function CorporatePage({ page }: CorporatePageProps) {
  const { language } = useSiteLanguage();

  if (page === "about") {
    const copy = ABOUT_COPY[language];
    return (
      <Shell>
        <h6>{copy.kicker}</h6>
        <h1>{copy.title}</h1>
        <p>{copy.mission}</p>
        <h2>{copy.positioningTitle}</h2>
        <p>{copy.positioning}</p>
        <h2>{copy.servicesTitle}</h2>
        <ul>
          {copy.services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
        <h2>{copy.geographyTitle}</h2>
        <p>{copy.geography}</p>
        <p>{copy.legalNote}</p>
        <Link className="noki-corporate-cta" href="/legal">
          {language === "ar" ? "المركز القانوني" : language === "en" ? "Legal Center" : "Centre légal"} →
        </Link>
      </Shell>
    );
  }

  if (page === "press") {
    const copy = PRESS_COPY[language];
    return (
      <Shell>
        <h6>{copy.kicker}</h6>
        <h1>{copy.title}</h1>
        <p>{copy.intro}</p>
        <h2>{copy.identityTitle}</h2>
        <ul>
          {copy.identity.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <h2>{copy.mediaTitle}</h2>
        <p>{copy.media}</p>
        <h2>{copy.contactTitle}</h2>
        <p>{copy.contact}</p>
        <a className="noki-corporate-cta" href={localizedPath(language, "/contact")}>
          {copy.contactTitle} →
        </a>
      </Shell>
    );
  }

  const copy = NEWS_COPY[language];
  return (
    <Shell>
      <h6>{copy.kicker}</h6>
      <h1>{copy.title}</h1>
      <p>{copy.body}</p>
    </Shell>
  );
}
