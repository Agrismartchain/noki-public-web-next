import type { Metadata } from "next";

import { DriverCandidacyPage } from "@/components/site/DriverCandidacyPage";
import { breadcrumbJsonLd, buildPageMetadata, crumbLabels, renderJsonLd, webPageJsonLd } from "@/lib/seo/metadata";
import { assertLocale } from "@/lib/seo/i18n";

type LocalizedPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: LocalizedPageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(assertLocale(locale), "driversTaxi");
}

export default async function LocalizedDriversTaxiPage({ params }: LocalizedPageProps) {
  const { locale } = await params;
  const currentLocale = assertLocale(locale);

  return (
    <>
      <DriverCandidacyPage activity="taxi" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderJsonLd(webPageJsonLd(currentLocale, "driversTaxi")) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: renderJsonLd(
            breadcrumbJsonLd(currentLocale, [
              { name: crumbLabels.home[currentLocale], page: "home" },
              { name: crumbLabels.drivers[currentLocale], page: "drivers" },
              { name: "Taxi & Taxi Moto", page: "driversTaxi" },
            ]),
          ),
        }}
      />
    </>
  );
}
