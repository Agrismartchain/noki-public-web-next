import type { ReactNode } from "react";
import localFont from "next/font/local";
import { notFound } from "next/navigation";

import { LanguageProvider } from "@/components/site/LanguageProvider";
import { LOCALE_DIRECTIONS, LOCALES, isLocale } from "@/lib/seo/i18n";

import "../globals.css";

// Self-hosted, not next/font/google: the Coolify production Docker build has
// no network access to fonts.googleapis.com/fonts.gstatic.com at build time,
// so next/font/google's build-time fetch failed there even though it worked
// in this sandbox (which does have outbound access). Each family below is
// the official Google Fonts variable TTF (OFL-licensed, license file next to
// it in src/fonts/) so the existing weight range (500-800 for Montserrat and
// Noto Kufi Arabic, 400-700 for Open Sans) is served from one file instead
// of four, with identical glyph coverage and metrics to the hosted version.
const montserrat = localFont({
  src: "../../fonts/montserrat/Montserrat-Variable.ttf",
  weight: "500 800",
  variable: "--font-montserrat",
  display: "swap",
});

const openSans = localFont({
  src: "../../fonts/open-sans/OpenSans-Variable.ttf",
  weight: "400 700",
  variable: "--font-open-sans",
  display: "swap",
});

const notoKufiArabic = localFont({
  src: "../../fonts/noto-kufi-arabic/NotoKufiArabic-Variable.ttf",
  weight: "500 800",
  variable: "--font-noto-kufi-arabic",
  display: "swap",
});

export const dynamicParams = false;

type LocaleLayoutProps = Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      dir={LOCALE_DIRECTIONS[locale]}
      data-lang={locale}
      className={`${montserrat.variable} ${openSans.variable} ${notoKufiArabic.variable}`}
    >
      <body>
        <LanguageProvider initialLanguage={locale}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
