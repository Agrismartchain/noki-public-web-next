"use client";

import { AUDIENCE_COPY } from "@/components/site/audienceContent";
import { AudienceEntries } from "@/components/site/AudienceEntries";
import { SITE_COPY } from "@/components/site/content";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { useSiteLanguage } from "@/components/site/LanguageProvider";
import { ServicesSection } from "@/components/site/ServicesSection";
import { SuperAppHero } from "@/components/site/SuperAppHero";
import { UsagesSection } from "@/components/site/UsagesSection";
import { localizedPath } from "@/lib/seo/i18n";

type HomePageProps = {
  superAppUrl: string | null;
  driverAppUrl: string | null;
};

export function HomePage({ superAppUrl, driverAppUrl }: HomePageProps) {
  const { language, setLanguage } = useSiteLanguage();
  const labels = AUDIENCE_COPY[language].superApp;

  const downloadLabels = AUDIENCE_COPY[language].download;

  const links = [
    { key: "services", label: labels.servicesKicker, href: "#services" },
    { key: "usages", label: labels.usagesKicker, href: "#usages" },
    { key: "professional", label: labels.entryPro.title, href: localizedPath(language, "/professionnel") },
    { key: "drivers", label: labels.entryDriver.title, href: localizedPath(language, "/chauffeurs") },
    { key: "ecosystem", label: SITE_COPY[language].nav.about, href: localizedPath(language, "/ecosysteme") },
    { key: "contact", label: SITE_COPY[language].nav.contact, href: localizedPath(language, "/contact") },
  ];

  // Customer download stays the pinned, always-visible primary header CTA
  // (download must never be more than one tap away). The driver app gets
  // its own prominent secondary CTA right next to it -- both apps are
  // directly downloadable from the header, with no launch-alert fallback.
  const primaryCta = { label: downloadLabels.navLabel, href: localizedPath(language, "/telecharger"), pinned: true };
  const secondaryCta = {
    label: downloadLabels.driver.cta,
    href: driverAppUrl ?? localizedPath(language, "/telecharger"),
  };

  return (
    <div className="site-shell" id="top">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        brandHref={localizedPath(language)}
        links={links}
        primaryCta={primaryCta}
        secondaryCta={secondaryCta}
      />
      <main className="site-main">
        <SuperAppHero language={language} superAppUrl={superAppUrl} driverAppUrl={driverAppUrl} />
        <ServicesSection language={language} />
        <UsagesSection language={language} />
        <AudienceEntries language={language} />
      </main>
      <Footer language={language} />
    </div>
  );
}
