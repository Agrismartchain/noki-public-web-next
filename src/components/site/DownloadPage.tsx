"use client";

import Image from "next/image";

import { AUDIENCE_COPY } from "@/components/site/audienceContent";
import { SITE_COPY } from "@/components/site/content";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { useSiteLanguage } from "@/components/site/LanguageProvider";
import { AndroidGlyph } from "@/components/site/SuperAppHero";
import { localizedPath } from "@/lib/seo/i18n";

type DownloadPageProps = {
  superAppUrl: string | null;
  driverAppUrl: string | null;
};

export function DownloadPage({ superAppUrl, driverAppUrl }: DownloadPageProps) {
  const { language, setLanguage, direction } = useSiteLanguage();
  const labels = AUDIENCE_COPY[language].download;
  const superAppLabels = AUDIENCE_COPY[language].superApp;
  const nav = SITE_COPY[language].nav;

  const links = [
    { key: "home", label: nav.home, href: localizedPath(language) },
    { key: "usages", label: superAppLabels.usagesKicker, href: `${localizedPath(language)}#usages` },
    { key: "contact", label: nav.contact, href: localizedPath(language, "/contact") },
  ];

  const cards = [
    {
      key: "customer",
      ...labels.customer,
      image: "/assets/app/app-screen-accueil.webp",
      imageAlt: `${labels.customer.name} — aperçu de l'application`,
      url: superAppUrl,
      pendingHref: localizedPath(language, "/contact"),
      applyHref: undefined as string | undefined,
      applyCta: undefined as string | undefined,
    },
    {
      key: "driver",
      ...labels.driver,
      image: "/assets/hero/hero-taxi-mobilite.webp",
      imageAlt: `${labels.driver.name} — chauffeurs et livreurs NOKI à Brazzaville`,
      url: driverAppUrl,
      pendingHref: localizedPath(language, "/chauffeurs"),
      // Driver candidacy stays visible alongside the download button itself
      // (not just as a pending-state fallback): downloading the app and
      // applying to drive are two separate steps, both needed.
      applyHref: localizedPath(language, "/chauffeurs"),
      applyCta: labels.driver.pendingCta,
    },
  ];

  return (
    <div className="site-shell" id="top">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        brandHref={localizedPath(language)}
        links={links}
        primaryCta={{ label: nav.contact, href: localizedPath(language, "/contact") }}
      />
      <main className="site-main">
        <section className="noki-download" aria-labelledby="noki-download-title" dir={direction}>
          <h6>{labels.kicker}</h6>
          <h1 id="noki-download-title">{labels.title}</h1>
          <p className="noki-download-intro">{labels.body}</p>
          <p className="noki-download-note">{labels.androidNote}</p>

          <div className="noki-download-grid">
            {cards.map((card) => (
              <article className="noki-download-card" key={card.key} data-app={card.key}>
                <div className="noki-download-card-visual">
                  <Image src={card.image} alt={card.imageAlt} width={512} height={768} unoptimized />
                </div>

                <div className="noki-download-card-body">
                  <div className="noki-download-card-head">
                    <span className="noki-download-card-icon" data-app={card.key}>
                      <Image src="/assets/brand/noki-logo-yellow.png" alt="" width={30} height={30} unoptimized />
                    </span>
                    <div>
                      <h2>{card.name}</h2>
                      <p className="noki-download-card-tagline">{card.tagline}</p>
                    </div>
                  </div>

                  <p className="noki-download-card-audience">{card.audience}</p>
                  <p className="noki-download-card-desc">{card.desc}</p>

                  <ul className="noki-download-card-usecases">
                    {card.useCases.map((useCase) => (
                      <li key={useCase}>{useCase}</li>
                    ))}
                  </ul>

                  {card.url ? (
                    <>
                      <a
                        className="noki-download-cta"
                        href={card.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-android=""
                      >
                        <AndroidGlyph />
                        {card.cta}
                      </a>
                      {card.applyHref ? (
                        <a className="noki-download-cta noki-download-cta-secondary" href={card.applyHref}>
                          {card.applyCta}
                        </a>
                      ) : null}
                    </>
                  ) : (
                    <div className="noki-download-pending">
                      <p className="noki-download-pending-title">{labels.pendingTitle}</p>
                      <p className="noki-download-pending-body">{card.pendingBody}</p>
                      <a className="noki-download-cta noki-download-cta-secondary" href={card.pendingHref}>
                        {card.pendingCta}
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="noki-download-install">
            <h6>{labels.installKicker}</h6>
            <h3>{labels.installTitle}</h3>
            <ol>
              {labels.installSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer language={language} />
    </div>
  );
}
