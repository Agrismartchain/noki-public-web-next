import type { Metadata } from "next";

import { FaqPage } from "@/components/site/FaqPage";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  crumbLabels,
  renderJsonLd,
  siteFaqJsonLd,
  webPageJsonLd,
} from "@/lib/seo/metadata";
import { assertLocale } from "@/lib/seo/i18n";

type LocalizedPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: LocalizedPageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(assertLocale(locale), "faq");
}

export default async function LocalizedFaqPage({ params }: LocalizedPageProps) {
  const { locale } = await params;
  const currentLocale = assertLocale(locale);

  return (
    <>
      <FaqPage />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderJsonLd(webPageJsonLd(currentLocale, "faq")) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderJsonLd(siteFaqJsonLd(currentLocale)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: renderJsonLd(
            breadcrumbJsonLd(currentLocale, [
              { name: crumbLabels.home[currentLocale], page: "home" },
              { name: "FAQ", page: "faq" },
            ]),
          ),
        }}
      />
    </>
  );
}
