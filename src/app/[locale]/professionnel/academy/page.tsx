import type { Metadata } from "next";

import { ProfessionalExtraPage } from "@/components/site/ProfessionalExtraPage";
import { breadcrumbJsonLd, buildPageMetadata, crumbLabels, renderJsonLd, webPageJsonLd } from "@/lib/seo/metadata";
import { assertLocale } from "@/lib/seo/i18n";

type LocalizedPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: LocalizedPageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(assertLocale(locale), "academy");
}

export default async function LocalizedAcademyPage({ params }: LocalizedPageProps) {
  const { locale } = await params;
  const currentLocale = assertLocale(locale);

  return (
    <>
      <ProfessionalExtraPage page="academy" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderJsonLd(webPageJsonLd(currentLocale, "academy")) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: renderJsonLd(
            breadcrumbJsonLd(currentLocale, [
              { name: crumbLabels.home[currentLocale], page: "home" },
              { name: crumbLabels.professional[currentLocale], page: "professional" },
              { name: "NOKI Academy", page: "academy" },
            ]),
          ),
        }}
      />
    </>
  );
}
