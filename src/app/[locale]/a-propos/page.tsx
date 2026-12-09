import type { Metadata } from "next";

import { CorporatePage } from "@/components/site/CorporatePage";
import { breadcrumbJsonLd, buildPageMetadata, crumbLabels, renderJsonLd, webPageJsonLd } from "@/lib/seo/metadata";
import { assertLocale } from "@/lib/seo/i18n";

type LocalizedPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: LocalizedPageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(assertLocale(locale), "about");
}

export default async function LocalizedAboutPage({ params }: LocalizedPageProps) {
  const { locale } = await params;
  const currentLocale = assertLocale(locale);

  return (
    <>
      <CorporatePage page="about" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderJsonLd(webPageJsonLd(currentLocale, "about")) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: renderJsonLd(
            breadcrumbJsonLd(currentLocale, [
              { name: crumbLabels.home[currentLocale], page: "home" },
              { name: "About", page: "about" },
            ]),
          ),
        }}
      />
    </>
  );
}
