import type { Metadata } from "next";

import { DownloadPage } from "@/components/site/DownloadPage";
import { resolveDriverAppUrl, resolveSuperAppUrl } from "@/lib/links/super-app-url";
import { buildPageMetadata, mobileApplicationJsonLd, renderJsonLd, webPageJsonLd } from "@/lib/seo/metadata";
import { assertLocale } from "@/lib/seo/i18n";

type LocalizedPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: LocalizedPageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(assertLocale(locale), "download");
}

// Same reasoning as /app and the home page: whether a real download link is
// shown depends on env vars read at request time, so this page must not be
// statically prerendered.
export const dynamic = "force-dynamic";

export default async function LocalizedDownloadPage({ params }: LocalizedPageProps) {
  const { locale } = await params;
  const currentLocale = assertLocale(locale);

  return (
    <>
      <DownloadPage superAppUrl={resolveSuperAppUrl()} driverAppUrl={resolveDriverAppUrl()} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderJsonLd(webPageJsonLd(currentLocale, "download")) }}
      />
      {mobileApplicationJsonLd(currentLocale).map((app) => (
        <script key={app.name} type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJsonLd(app) }} />
      ))}
    </>
  );
}
