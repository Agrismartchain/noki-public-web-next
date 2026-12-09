import Image from "next/image";

import { localizedPath } from "@/lib/seo/i18n";

import { AUDIENCE_COPY } from "./audienceContent";
import type { Language } from "./content";

type SuperAppHeroProps = {
  language: Language;
  superAppUrl: string | null;
  driverAppUrl: string | null;
};

export function SuperAppHero({ language, superAppUrl, driverAppUrl }: SuperAppHeroProps) {
  const labels = AUDIENCE_COPY[language].superApp;
  const common = AUDIENCE_COPY[language].common;
  const downloadLabels = AUDIENCE_COPY[language].download;
  const downloadHref = localizedPath(language, "/telecharger");

  return (
    <section className="noki-superhero" aria-labelledby="noki-superhero-title">
      <div className="noki-hero-glow-left" aria-hidden="true" />

      <div className="noki-superhero-copy">
        <span className="noki-superhero-badge">{common.locationBadge}</span>

        <h1 className="noki-superhero-title" id="noki-superhero-title">
          {labels.title1}
          <br />
          <span>{labels.titleAccent}</span>
        </h1>

        <p className="noki-superhero-subtitle">{labels.subtitle}</p>

        <div className="noki-superhero-actions">
          {superAppUrl ? (
            <a className="noki-hero-cta-primary" href={superAppUrl} target="_blank" rel="noopener noreferrer">
              {labels.ctaOpen}
            </a>
          ) : (
            <a className="noki-hero-cta-primary" href={localizedPath(language, "/app")}>
              {labels.ctaNotify}
            </a>
          )}
          <a className="noki-hero-cta-secondary" href="#usages">
            {labels.usagesKicker}
          </a>
        </div>

        <div className="noki-superhero-downloads" aria-label={downloadLabels.title}>
          <a className="noki-superhero-download-badge" href={superAppUrl ?? downloadHref} target={superAppUrl ? "_blank" : undefined} rel={superAppUrl ? "noopener noreferrer" : undefined}>
            <span className="noki-superhero-download-icon" aria-hidden="true">
              <AndroidGlyph />
            </span>
            <span className="noki-superhero-download-text">
              <small>{downloadLabels.androidNote.split(".")[0]}</small>
              <strong>{downloadLabels.customer.name}</strong>
            </span>
          </a>
          <a className="noki-superhero-download-badge" href={driverAppUrl ?? downloadHref} target={driverAppUrl ? "_blank" : undefined} rel={driverAppUrl ? "noopener noreferrer" : undefined}>
            <span className="noki-superhero-download-icon" aria-hidden="true">
              <AndroidGlyph />
            </span>
            <span className="noki-superhero-download-text">
              <small>{downloadLabels.driver.tagline}</small>
              <strong>{downloadLabels.driver.name}</strong>
            </span>
          </a>
        </div>
      </div>

      <div className="noki-superhero-visual">
        <div className="noki-hero-visual-glow-cyan" aria-hidden="true" />
        <div className="noki-hero-visual-glow-yellow" aria-hidden="true" />
        <Image
          className="noki-superhero-photo"
          src="/assets/hero/hero-brazzaville-launch.webp"
          alt=""
          width={1672}
          height={941}
          priority
          unoptimized
        />
        <Image
          className="noki-superhero-screen"
          src="/assets/app/app-screen-accueil.webp"
          alt="Aperçu de la Super App NOKI"
          width={512}
          height={768}
          priority
          unoptimized
        />
      </div>
    </section>
  );
}

function AndroidGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M17.6 9.48l1.84-3.18a.5.5 0 0 0-.86-.5l-1.86 3.22a9.3 9.3 0 0 0-7.44 0L7.42 5.8a.5.5 0 0 0-.86.5L8.4 9.48C5.66 11.08 3.8 13.86 3.5 17.1h17c-.3-3.24-2.16-6.02-4.9-7.62M8.5 14.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2m7 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2" />
    </svg>
  );
}
