"use client";

import Image from "next/image";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { useSiteLanguage } from "@/components/site/LanguageProvider";
import { SITE_COPY } from "@/components/site/content";
import { SERVICES_COPY, type ServiceSlug } from "@/components/site/servicesContent";
import { localizedPath, type LocalizedRoute } from "@/lib/seo/i18n";

type ServiceDetailPageProps = {
  slug: ServiceSlug;
};

const SECTION_LABELS = {
  fr: { benefits: "Pourquoi utiliser ce service", howTo: "Comment ça marche" },
  en: { benefits: "Why use this service", howTo: "How it works" },
  ar: { benefits: "لماذا تستخدم هذه الخدمة", howTo: "كيف تعمل" },
} as const;

export function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  const { language, setLanguage, direction } = useSiteLanguage();
  const nav = SITE_COPY[language].nav;
  const copy = SERVICES_COPY[language];
  const item = copy.items[slug];

  const links = [
    { key: "home", label: nav.home, href: localizedPath(language) },
    { key: "services", label: nav.services, href: localizedPath(language, "/services") },
    { key: "contact", label: nav.contact, href: localizedPath(language, "/contact") },
  ];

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
      <main className="site-main noki-service-main" dir={direction}>
        <section className="noki-service-hero">
          <div className="noki-service-hero-media">
            <Image src={item.image} alt="" width={1200} height={800} unoptimized />
          </div>
          <div className="noki-service-hero-copy">
            <p className="noki-service-kicker">{item.kicker}</p>
            <h1>{item.title}</h1>
            <p className="noki-service-definition">{item.definition}</p>
            <a className="noki-service-cta" href={localizedPath(language, "/telecharger")}>
              {copy.downloadCta} →
            </a>
          </div>
        </section>

        <section className="noki-service-section">
          <h2>{SECTION_LABELS[language].benefits}</h2>
          <ul className="noki-service-list">
            {item.benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </section>

        <section className="noki-service-section">
          <h2>{SECTION_LABELS[language].howTo}</h2>
          <ol className="noki-service-list noki-service-steps">
            {item.howTo.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="noki-service-section">
          <p className="noki-service-coverage">{item.coverage}</p>
          {item.professionalHref && item.professionalLabel ? (
            <p className="noki-service-pro-note">
              {copy.professionalCtaPrefix}{" "}
              <a href={localizedPath(language, item.professionalHref as LocalizedRoute)}>{item.professionalLabel} →</a>
            </p>
          ) : null}
        </section>

        {item.faqs.length > 0 ? (
          <section className="noki-service-section">
            <h2>{copy.faqTitle}</h2>
            <dl className="noki-faq-list noki-service-faq">
              {item.faqs.map((faq) => (
                <div className="noki-faq-item" key={faq.q}>
                  <dt className="noki-faq-question">{faq.q}</dt>
                  <dd className="noki-faq-answer">{faq.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}
      </main>
      <Footer language={language} />
    </div>
  );
}
