import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServiceDetailPage } from "@/components/site/ServiceDetailPage";
import { SERVICES_COPY, SERVICE_SLUGS, type ServiceSlug } from "@/components/site/servicesContent";
import {
  SERVICE_SEO_PAGE,
  breadcrumbJsonLd,
  buildPageMetadata,
  crumbLabels,
  renderJsonLd,
  serviceFaqJsonLd,
  serviceJsonLd,
  webPageJsonLd,
} from "@/lib/seo/metadata";
import { assertLocale, LOCALES } from "@/lib/seo/i18n";

type LocalizedServicePageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

function isServiceSlug(slug: string): slug is ServiceSlug {
  return (SERVICE_SLUGS as readonly string[]).includes(slug);
}

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => SERVICE_SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: LocalizedServicePageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isServiceSlug(slug)) return {};
  return buildPageMetadata(assertLocale(locale), SERVICE_SEO_PAGE[slug]);
}

export default async function LocalizedServiceDetailPage({ params }: LocalizedServicePageProps) {
  const { locale, slug } = await params;
  if (!isServiceSlug(slug)) {
    notFound();
  }
  const currentLocale = assertLocale(locale);
  const seoPage = SERVICE_SEO_PAGE[slug];
  const faq = serviceFaqJsonLd(currentLocale, slug);
  const service = serviceJsonLd(currentLocale)[SERVICE_SLUGS.indexOf(slug)];

  return (
    <>
      <ServiceDetailPage slug={slug} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderJsonLd(webPageJsonLd(currentLocale, seoPage)) }}
      />
      {service ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJsonLd(service) }} />
      ) : null}
      {faq ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJsonLd(faq) }} /> : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: renderJsonLd(
            breadcrumbJsonLd(currentLocale, [
              { name: crumbLabels.home[currentLocale], page: "home" },
              { name: "Services", page: "services" },
              { name: SERVICES_COPY[currentLocale].items[slug].title, page: seoPage },
            ]),
          ),
        }}
      />
    </>
  );
}
