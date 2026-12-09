import type { MetadataRoute } from "next";

import { LOCALES, localizedPath } from "@/lib/seo/i18n";
import { SITE_URL } from "@/lib/seo/metadata";

const INDEXABLE_ROUTES = [
  "/",
  "/contact",
  "/register",
  "/telecharger",
  "/professionnel",
  "/professionnel/cod",
  "/professionnel/restaurants",
  "/professionnel/supermarches",
  "/professionnel/pharmacies",
  "/professionnel/vendeurs",
  "/chauffeurs",
  "/chauffeurs/taxi",
  "/chauffeurs/livreur",
  "/faq",
  "/ecosysteme",
  "/services",
  "/services/taxi",
  "/services/taxi-moto",
  "/services/food",
  "/services/courses",
  "/services/marketplace",
  "/services/pharmacies",
  "/services/cargo",
  "/professionnel/ads",
  "/professionnel/academy",
  "/a-propos",
  "/presse",
  "/actualites",
] as const;

// Legal Center routes are not locale-prefixed: French is the authoritative
// legal language, so each policy has a single canonical URL.
const LEGAL_ROUTES = [
  "/legal",
  "/legal/cgu",
  "/legal/cgv",
  "/legal/retours",
  "/legal/confidentialite",
  "/legal/cookies",
  "/legal/partenaires",
  "/legal/chauffeurs",
  "/legal/reclamations",
  "/legal/mentions-legales",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const localizedEntries = LOCALES.flatMap((locale) =>
    INDEXABLE_ROUTES.map((route) => ({
      url: `${SITE_URL}${localizedPath(locale, route)}`,
    })),
  );
  const legalEntries = LEGAL_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
  }));
  return [...localizedEntries, ...legalEntries];
}
