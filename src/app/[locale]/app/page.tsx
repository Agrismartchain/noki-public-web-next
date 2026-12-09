import { redirect } from "next/navigation";

import { localizedPath } from "@/lib/seo/i18n";
import { assertLocale } from "@/lib/seo/i18n";

type LocalizedPageProps = {
  params: Promise<{ locale: string }>;
};

// /app used to be a dedicated "pre-launch alert" page (a waiting-list form
// for the Super App before it was downloadable). Now that real commercial
// production has been authorized, there is nothing left for that page to
// collect: /telecharger is the one authoritative place for both apps,
// showing a real download link when one is configured. A permanent
// redirect keeps old bookmarks/backlinks working instead of 404ing.
export default async function LocalizedAppPageRedirect({ params }: LocalizedPageProps) {
  const { locale } = await params;
  const currentLocale = assertLocale(locale);
  redirect(localizedPath(currentLocale, "/telecharger"));
}
