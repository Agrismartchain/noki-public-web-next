import type { Metadata } from "next";

import { SITE_COPY } from "@/components/site/content";
import { ABOUT_COPY, NEWS_COPY, PRESS_COPY } from "@/components/site/corporateContent";
import { ECOSYSTEM_COPY } from "@/components/site/ecosystemContent";
import { ACADEMY_COPY, ADS_COPY } from "@/components/site/professionalExtrasContent";
import { SERVICES_COPY, SERVICE_SLUGS, type ServiceSlug } from "@/components/site/servicesContent";
import { SITE_FAQ } from "@/components/site/siteFaq";

import { DEFAULT_LOCALE, LOCALES, type Locale, type LocalizedRoute, localizedPath } from "./i18n";

export const SITE_URL = "https://noki-services.com";
export const SITE_NAME = "NOKI SERVICES";
export const OG_IMAGE_PATH = "/og/noki-service-og-1200x630.png";
export const LOGO_PATH = "/assets/brand/noki-logo-yellow.png";

export type SeoPage =
  | "home"
  | "contact"
  | "register"
  | "login"
  | "app"
  | "download"
  | "professional"
  | "cod"
  | "restaurants"
  | "supermarkets"
  | "pharmacies"
  | "vendors"
  | "drivers"
  | "driversTaxi"
  | "driversCourier"
  | "faq"
  | "ecosystem"
  | "services"
  | "serviceTaxi"
  | "serviceTaxiMoto"
  | "serviceFood"
  | "serviceCourses"
  | "serviceMarketplace"
  | "servicePharmacies"
  | "serviceCargo"
  | "ads"
  | "academy"
  | "about"
  | "press"
  | "news";

export type ServiceSeoPage =
  | "serviceTaxi"
  | "serviceTaxiMoto"
  | "serviceFood"
  | "serviceCourses"
  | "serviceMarketplace"
  | "servicePharmacies"
  | "serviceCargo";

// Maps each service slug (servicesContent.ts) onto its SeoPage key, so
// ServiceDetailPage and its route file can build canonical URLs, Service
// JSON-LD and breadcrumbs without duplicating the slug/route relationship.
export const SERVICE_SEO_PAGE: Record<ServiceSlug, ServiceSeoPage> = {
  taxi: "serviceTaxi",
  "taxi-moto": "serviceTaxiMoto",
  food: "serviceFood",
  courses: "serviceCourses",
  marketplace: "serviceMarketplace",
  pharmacies: "servicePharmacies",
  cargo: "serviceCargo",
};

const pageRoutes = {
  home: "/",
  contact: "/contact",
  register: "/register",
  login: "/login",
  app: "/app",
  download: "/telecharger",
  professional: "/professionnel",
  cod: "/professionnel/cod",
  restaurants: "/professionnel/restaurants",
  supermarkets: "/professionnel/supermarches",
  pharmacies: "/professionnel/pharmacies",
  vendors: "/professionnel/vendeurs",
  drivers: "/chauffeurs",
  driversTaxi: "/chauffeurs/taxi",
  driversCourier: "/chauffeurs/livreur",
  faq: "/faq",
  ecosystem: "/ecosysteme",
  services: "/services",
  serviceTaxi: "/services/taxi",
  serviceTaxiMoto: "/services/taxi-moto",
  serviceFood: "/services/food",
  serviceCourses: "/services/courses",
  serviceMarketplace: "/services/marketplace",
  servicePharmacies: "/services/pharmacies",
  serviceCargo: "/services/cargo",
  ads: "/professionnel/ads",
  academy: "/professionnel/academy",
  about: "/a-propos",
  press: "/presse",
  news: "/actualites",
} as const satisfies Record<SeoPage, LocalizedRoute>;

const ogLocales = {
  fr: "fr_FR",
  en: "en_US",
  ar: "ar_AR",
} as const satisfies Record<Locale, string>;

// Shown on every page's share card (Open Graph/Twitter), so this has to
// describe the actual public-facing business -- the consumer Super App and
// its driver app -- not the old COD/e-commerce-ops positioning, which only
// the dedicated /professionnel/cod page still legitimately describes.
const ogImageAlt = {
  fr: "NOKI SERVICES, Super App à Brazzaville : taxi, livraison de repas, courses et marketplace",
  en: "NOKI SERVICES, the Super App in Brazzaville: taxi, food delivery, groceries and marketplace",
  ar: "NOKI SERVICES، التطبيق الشامل في برازافيل: تاكسي وتوصيل وجبات وتسوق وسوق إلكتروني",
} as const satisfies Record<Locale, string>;

const seoCopy = {
  home: {
    fr: {
      title: "NOKI | Taxi, livraison de repas et courses à Brazzaville",
      description:
        "NOKI réunit à Brazzaville, Congo, le taxi et taxi moto, la livraison de repas, les courses en ligne et la livraison de colis dans une seule Super App : suivi en direct et paiement à la livraison. Téléchargez Noki Services pour commander, ou Noki Driver pour conduire.",
    },
    en: {
      title: "NOKI | Taxi, food delivery and groceries in Brazzaville",
      description:
        "NOKI brings taxi and taxi moto rides, food delivery, online groceries and parcel delivery in Brazzaville, Congo into one Super App: live tracking and cash on delivery. Download Noki Services to order, or Noki Driver to drive.",
    },
    ar: {
      title: "NOKI | تاكسي وتوصيل وجبات وتسوق في برازافيل",
      description:
        "يجمع NOKI في برازافيل بالكونغو التاكسي والتاكسي-دراجة وتوصيل الوجبات والتسوق عبر الإنترنت وتوصيل الطرود داخل تطبيق واحد شامل: تتبع مباشر ودفع عند الاستلام. حمّل Noki Services للطلب، أو Noki Driver للقيادة.",
    },
  },
  contact: {
    fr: {
      title: "Contact | NOKI SERVICES",
      description:
        "Contactez NOKI SERVICES à Brazzaville : question sur la Super App ou l'application chauffeur, demande de partenariat commerçant, ou demande commerciale e-commerce et COD.",
    },
    en: {
      title: "Contact | NOKI SERVICES",
      description:
        "Contact NOKI SERVICES in Brazzaville: a question about the Super App or the driver app, a merchant partnership request, or a commercial e-commerce and COD request.",
    },
    ar: {
      title: "التواصل | NOKI SERVICES",
      description:
        "تواصل مع NOKI SERVICES في برازافيل: سؤال عن التطبيق الشامل أو تطبيق السائق، أو طلب شراكة تجارية، أو استفسار تجاري عن التجارة الإلكترونية والدفع عند الاستلام.",
    },
  },
  register: {
    fr: {
      title: "Inscription e-commerçant | NOKI SERVICES",
      description:
        "Déposez votre demande d’inscription e-commerçant et présentez vos opérations, volumes, besoins logistiques, COD et intégrations à NOKI SERVICES.",
    },
    en: {
      title: "Merchant Registration | NOKI SERVICES",
      description:
        "Submit your merchant registration request and provide details about your operations, volumes, delivery, COD and integration needs.",
    },
    ar: {
      title: "تسجيل التاجر الإلكتروني | NOKI SERVICES",
      description:
        "أرسل طلب تسجيل التاجر الإلكتروني وقدم معلومات عن عملياتك وحجم الطلبات والتوصيل والدفع عند الاستلام واحتياجات التكامل.",
    },
  },
  login: {
    fr: {
      title: "Connexion | NOKI SERVICES",
      description: "Interface de connexion marchand NOKI SERVICES.",
    },
    en: {
      title: "Sign in | NOKI SERVICES",
      description: "NOKI SERVICES merchant sign-in interface.",
    },
    ar: {
      title: "تسجيل الدخول | NOKI SERVICES",
      description: "واجهة تسجيل دخول التاجر إلى NOKI SERVICES.",
    },
  },
  app: {
    fr: {
      title: "Télécharger la Super App NOKI | Brazzaville",
      description:
        "Ouvrez ou téléchargez la Super App NOKI à Brazzaville : commandez, suivez votre livraison en direct, payez à la livraison.",
    },
    en: {
      title: "Get the NOKI Super App | Brazzaville",
      description:
        "Open or download the NOKI Super App in Brazzaville: order, track your delivery live, pay cash on delivery.",
    },
    ar: {
      title: "حمّل تطبيق NOKI الشامل | برازافيل",
      description: "افتح أو حمّل تطبيق NOKI الشامل في برازافيل: اطلب، تتبع توصيلك مباشرة، ادفع عند الاستلام.",
    },
  },
  download: {
    fr: {
      title: "Télécharger Noki Services et Noki Driver | NOKI SERVICES",
      description:
        "Téléchargez Noki Services (application cliente) et Noki Driver (chauffeurs & livreurs), les deux applications Android NOKI SERVICES pour Brazzaville.",
    },
    en: {
      title: "Download Noki Services and Noki Driver | NOKI SERVICES",
      description:
        "Download Noki Services (customer app) and Noki Driver (drivers & couriers app), NOKI SERVICES' two Android apps for Brazzaville.",
    },
    ar: {
      title: "تحميل Noki Services وNoki Driver | NOKI SERVICES",
      description: "حمّل Noki Services (تطبيق العملاء) وNoki Driver (تطبيق السائقين وعمال التوصيل)، تطبيقا NOKI SERVICES لنظام أندرويد في برازافيل.",
    },
  },
  professional: {
    fr: {
      title: "Espace professionnel | NOKI SERVICES",
      description:
        "Restaurants, supermarchés, pharmacies et vendeurs : rejoignez NOKI pour la livraison, le paiement à la livraison et la gestion de vos opérations.",
    },
    en: {
      title: "Professional space | NOKI SERVICES",
      description:
        "Restaurants, supermarkets, pharmacies and sellers: join NOKI for delivery, cash on delivery and operations management.",
    },
    ar: {
      title: "فضاء المحترفين | NOKI SERVICES",
      description: "المطاعم والمتاجر والصيدليات والبائعون: انضموا إلى NOKI للتوصيل والدفع عند الاستلام وإدارة عملياتكم.",
    },
  },
  cod: {
    fr: {
      title: "NOKI SERVICES | Gestion COD & opérations e-commerce en Afrique",
      description:
        "Centralisez commandes, confirmation, stock, livraison, encaissement COD, reversements et gouvernance sur une plateforme pensée pour les opérations e-commerce en Afrique.",
    },
    en: {
      title: "NOKI SERVICES | COD & E-commerce Operations in Africa",
      description:
        "Centralize orders, confirmation, inventory, delivery, COD collection, settlements and governance on one platform built for e-commerce operations in Africa.",
    },
    ar: {
      title: "NOKI SERVICES | إدارة الدفع عند الاستلام وعمليات التجارة الإلكترونية في أفريقيا",
      description:
        "منصة موحدة لإدارة الطلبات والتأكيد والمخزون والتوصيل وتحصيل الدفع عند الاستلام والتسويات والحوكمة لعمليات التجارة الإلكترونية في أفريقيا.",
    },
  },
  restaurants: {
    fr: {
      title: "Restaurants partenaires | NOKI",
      description: "Référencez votre restaurant sur NOKI : commandes, livraison et paiement à la livraison à Brazzaville.",
    },
    en: {
      title: "Partner restaurants | NOKI",
      description: "List your restaurant on NOKI: orders, delivery and cash on delivery in Brazzaville.",
    },
    ar: {
      title: "مطاعم شريكة | NOKI",
      description: "أضف مطعمك إلى NOKI: الطلبات والتوصيل والدفع عند الاستلام في برازافيل.",
    },
  },
  supermarkets: {
    fr: {
      title: "Supermarchés partenaires | NOKI",
      description: "Vendez vos produits via NOKI : commandes, livraison et paiement à la livraison à Brazzaville.",
    },
    en: {
      title: "Partner supermarkets | NOKI",
      description: "Sell your products through NOKI: orders, delivery and cash on delivery in Brazzaville.",
    },
    ar: {
      title: "سوبرماركت شريك | NOKI",
      description: "بيع منتجاتك عبر NOKI: الطلبات والتوصيل والدفع عند الاستلام في برازافيل.",
    },
  },
  pharmacies: {
    fr: {
      title: "Pharmacies partenaires | NOKI",
      description: "Rendez votre pharmacie accessible via NOKI : commandes, livraison et paiement à la livraison à Brazzaville.",
    },
    en: {
      title: "Partner pharmacies | NOKI",
      description: "Make your pharmacy reachable through NOKI: orders, delivery and cash on delivery in Brazzaville.",
    },
    ar: {
      title: "صيدليات شريكة | NOKI",
      description: "اجعل صيدليتك متاحة عبر NOKI: الطلبات والتوصيل والدفع عند الاستلام في برازافيل.",
    },
  },
  vendors: {
    fr: {
      title: "Marketplace Congo — Vendeurs partenaires | NOKI",
      description:
        "Vendez sur la marketplace NOKI au Congo-Brazzaville, ou utilisez seulement la livraison et le paiement à la livraison pour votre activité existante.",
    },
    en: {
      title: "Congo marketplace — Partner sellers | NOKI",
      description: "Sell on the NOKI marketplace in Congo-Brazzaville, or just use delivery and cash on delivery for your existing business.",
    },
    ar: {
      title: "البائعون | NOKI",
      description: "بيع على سوق NOKI، أو استخدم فقط التوصيل والدفع عند الاستلام لنشاطك الحالي.",
    },
  },
  drivers: {
    fr: {
      title: "Chauffeurs & livreurs | NOKI",
      description: "Devenez chauffeur taxi ou livreur partenaire NOKI à Brazzaville. Déposez votre candidature.",
    },
    en: {
      title: "Drivers & couriers | NOKI",
      description: "Become a partner taxi driver or courier with NOKI in Brazzaville. Apply now.",
    },
    ar: {
      title: "السائقون وعمال التوصيل | NOKI",
      description: "كن سائق تاكسي أو عامل توصيل شريكًا لـ NOKI في برازافيل. قدّم طلبك الآن.",
    },
  },
  driversTaxi: {
    fr: {
      title: "Candidature chauffeur taxi | NOKI",
      description: "Déposez votre candidature de chauffeur taxi partenaire NOKI à Brazzaville.",
    },
    en: {
      title: "Taxi driver application | NOKI",
      description: "Apply to become a partner taxi driver with NOKI in Brazzaville.",
    },
    ar: {
      title: "طلب سائق تاكسي | NOKI",
      description: "قدّم طلبك لتصبح سائق تاكسي شريكًا لـ NOKI في برازافيل.",
    },
  },
  driversCourier: {
    fr: {
      title: "Candidature livreur | NOKI",
      description: "Déposez votre candidature de livreur partenaire NOKI à Brazzaville.",
    },
    en: {
      title: "Courier application | NOKI",
      description: "Apply to become a partner courier with NOKI in Brazzaville.",
    },
    ar: {
      title: "طلب عامل توصيل | NOKI",
      description: "قدّم طلبك لتصبح عامل توصيل شريكًا لـ NOKI في برازافيل.",
    },
  },
  faq: {
    fr: {
      title: "Questions fréquentes sur NOKI SERVICES | NOKI",
      description:
        "Qu'est-ce que NOKI SERVICES, comment réserver un taxi, commander un repas, télécharger Noki Services ou devenir chauffeur à Brazzaville : toutes les réponses.",
    },
    en: {
      title: "Frequently asked questions about NOKI SERVICES | NOKI",
      description:
        "What is NOKI SERVICES, how to book a taxi, order food, download Noki Services or become a driver in Brazzaville: all the answers.",
    },
    ar: {
      title: "الأسئلة الشائعة حول NOKI SERVICES | NOKI",
      description: "ما هي NOKI SERVICES، وكيفية حجز تاكسي، وطلب وجبة، وتحميل Noki Services، أو أن تصبح سائقًا في برازافيل: كل الأجوبة.",
    },
  },
  ecosystem: {
    fr: { title: ECOSYSTEM_COPY.fr.seoTitle, description: ECOSYSTEM_COPY.fr.seoDescription },
    en: { title: ECOSYSTEM_COPY.en.seoTitle, description: ECOSYSTEM_COPY.en.seoDescription },
    ar: { title: ECOSYSTEM_COPY.ar.seoTitle, description: ECOSYSTEM_COPY.ar.seoDescription },
  },
  services: {
    fr: { title: "Services NOKI à Brazzaville | NOKI SERVICES", description: SERVICES_COPY.fr.hubBody },
    en: { title: "NOKI services in Brazzaville | NOKI SERVICES", description: SERVICES_COPY.en.hubBody },
    ar: { title: "خدمات NOKI في برازافيل | NOKI SERVICES", description: SERVICES_COPY.ar.hubBody },
  },
  serviceTaxi: {
    fr: { title: SERVICES_COPY.fr.items.taxi.seoTitle, description: SERVICES_COPY.fr.items.taxi.seoDescription },
    en: { title: SERVICES_COPY.en.items.taxi.seoTitle, description: SERVICES_COPY.en.items.taxi.seoDescription },
    ar: { title: SERVICES_COPY.ar.items.taxi.seoTitle, description: SERVICES_COPY.ar.items.taxi.seoDescription },
  },
  serviceTaxiMoto: {
    fr: { title: SERVICES_COPY.fr.items["taxi-moto"].seoTitle, description: SERVICES_COPY.fr.items["taxi-moto"].seoDescription },
    en: { title: SERVICES_COPY.en.items["taxi-moto"].seoTitle, description: SERVICES_COPY.en.items["taxi-moto"].seoDescription },
    ar: { title: SERVICES_COPY.ar.items["taxi-moto"].seoTitle, description: SERVICES_COPY.ar.items["taxi-moto"].seoDescription },
  },
  serviceFood: {
    fr: { title: SERVICES_COPY.fr.items.food.seoTitle, description: SERVICES_COPY.fr.items.food.seoDescription },
    en: { title: SERVICES_COPY.en.items.food.seoTitle, description: SERVICES_COPY.en.items.food.seoDescription },
    ar: { title: SERVICES_COPY.ar.items.food.seoTitle, description: SERVICES_COPY.ar.items.food.seoDescription },
  },
  serviceCourses: {
    fr: { title: SERVICES_COPY.fr.items.courses.seoTitle, description: SERVICES_COPY.fr.items.courses.seoDescription },
    en: { title: SERVICES_COPY.en.items.courses.seoTitle, description: SERVICES_COPY.en.items.courses.seoDescription },
    ar: { title: SERVICES_COPY.ar.items.courses.seoTitle, description: SERVICES_COPY.ar.items.courses.seoDescription },
  },
  serviceMarketplace: {
    fr: { title: SERVICES_COPY.fr.items.marketplace.seoTitle, description: SERVICES_COPY.fr.items.marketplace.seoDescription },
    en: { title: SERVICES_COPY.en.items.marketplace.seoTitle, description: SERVICES_COPY.en.items.marketplace.seoDescription },
    ar: { title: SERVICES_COPY.ar.items.marketplace.seoTitle, description: SERVICES_COPY.ar.items.marketplace.seoDescription },
  },
  servicePharmacies: {
    fr: { title: SERVICES_COPY.fr.items.pharmacies.seoTitle, description: SERVICES_COPY.fr.items.pharmacies.seoDescription },
    en: { title: SERVICES_COPY.en.items.pharmacies.seoTitle, description: SERVICES_COPY.en.items.pharmacies.seoDescription },
    ar: { title: SERVICES_COPY.ar.items.pharmacies.seoTitle, description: SERVICES_COPY.ar.items.pharmacies.seoDescription },
  },
  serviceCargo: {
    fr: { title: SERVICES_COPY.fr.items.cargo.seoTitle, description: SERVICES_COPY.fr.items.cargo.seoDescription },
    en: { title: SERVICES_COPY.en.items.cargo.seoTitle, description: SERVICES_COPY.en.items.cargo.seoDescription },
    ar: { title: SERVICES_COPY.ar.items.cargo.seoTitle, description: SERVICES_COPY.ar.items.cargo.seoDescription },
  },
  ads: {
    fr: { title: ADS_COPY.fr.seoTitle, description: ADS_COPY.fr.seoDescription },
    en: { title: ADS_COPY.en.seoTitle, description: ADS_COPY.en.seoDescription },
    ar: { title: ADS_COPY.ar.seoTitle, description: ADS_COPY.ar.seoDescription },
  },
  academy: {
    fr: { title: ACADEMY_COPY.fr.seoTitle, description: ACADEMY_COPY.fr.seoDescription },
    en: { title: ACADEMY_COPY.en.seoTitle, description: ACADEMY_COPY.en.seoDescription },
    ar: { title: ACADEMY_COPY.ar.seoTitle, description: ACADEMY_COPY.ar.seoDescription },
  },
  about: {
    fr: { title: ABOUT_COPY.fr.seoTitle, description: ABOUT_COPY.fr.seoDescription },
    en: { title: ABOUT_COPY.en.seoTitle, description: ABOUT_COPY.en.seoDescription },
    ar: { title: ABOUT_COPY.ar.seoTitle, description: ABOUT_COPY.ar.seoDescription },
  },
  press: {
    fr: { title: PRESS_COPY.fr.seoTitle, description: PRESS_COPY.fr.seoDescription },
    en: { title: PRESS_COPY.en.seoTitle, description: PRESS_COPY.en.seoDescription },
    ar: { title: PRESS_COPY.ar.seoTitle, description: PRESS_COPY.ar.seoDescription },
  },
  news: {
    fr: { title: NEWS_COPY.fr.seoTitle, description: NEWS_COPY.fr.seoDescription },
    en: { title: NEWS_COPY.en.seoTitle, description: NEWS_COPY.en.seoDescription },
    ar: { title: NEWS_COPY.ar.seoTitle, description: NEWS_COPY.ar.seoDescription },
  },
} as const satisfies Record<SeoPage, Record<Locale, { title: string; description: string }>>;

export function canonicalUrl(locale: Locale, page: SeoPage) {
  return `${SITE_URL}${localizedPath(locale, pageRoutes[page])}`;
}

export function pageAlternates(page: SeoPage) {
  const route = pageRoutes[page];

  return {
    fr: `${SITE_URL}${localizedPath("fr", route)}`,
    en: `${SITE_URL}${localizedPath("en", route)}`,
    ar: `${SITE_URL}${localizedPath("ar", route)}`,
    "x-default": `${SITE_URL}${localizedPath(DEFAULT_LOCALE, route)}`,
  };
}

// Google Search Console / Bing Webmaster Tools site-ownership verification.
// Read from env only -- never a hardcoded placeholder code -- so the <meta>
// tag appears once NOKI supplies the real value and stays absent otherwise.
function searchEngineVerification(): Metadata["verification"] {
  const google = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  const bing = process.env.BING_SITE_VERIFICATION?.trim();
  if (!google && !bing) return undefined;
  return {
    google: google || undefined,
    other: bing ? { "msvalidate.01": bing } : undefined,
  };
}

export function buildPageMetadata(locale: Locale, page: SeoPage): Metadata {
  const copy = seoCopy[page][locale];
  const canonical = canonicalUrl(locale, page);
  const alternatives = pageAlternates(page);
  const alternateLocales = LOCALES.filter((candidate) => candidate !== locale).map((candidate) => ogLocales[candidate]);

  return {
    metadataBase: new URL(SITE_URL),
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical,
      languages: alternatives,
    },
    verification: searchEngineVerification(),
    robots: page === "login" ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: canonical,
      title: copy.title,
      description: copy.description,
      locale: ogLocales[locale],
      alternateLocale: alternateLocales,
      images: [
        {
          url: `${SITE_URL}${OG_IMAGE_PATH}`,
          width: 1200,
          height: 630,
          alt: ogImageAlt[locale],
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: [`${SITE_URL}${OG_IMAGE_PATH}`],
    },
  };
}

export function organizationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}${LOGO_PATH}`,
    description: seoCopy.home[locale].description,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: [...LOCALES],
  };
}

export function faqJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: SITE_COPY[locale].faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

// Ecosystem-level FAQPage for the /faq page -- kept separate from faqJsonLd
// above (which stays tied to the COD-platform FAQ visible on
// /professionnel/cod) so this page's structured data always matches
// SITE_FAQ, the content it actually renders.
export function siteFaqJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: SITE_FAQ[locale].items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function webPageJsonLd(locale: Locale, page: Exclude<SeoPage, "home">) {
  const copy = seoCopy[page][locale];

  return {
    "@context": "https://schema.org",
    "@type": page === "contact" ? "ContactPage" : page === "about" ? "AboutPage" : "WebPage",
    name: copy.title,
    description: copy.description,
    url: canonicalUrl(locale, page),
    inLanguage: locale,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

// Shared, short breadcrumb labels reused across every BreadcrumbList so
// "Home"/"Businesses" text never drifts between pages.
export const crumbLabels = {
  home: { fr: "Accueil", en: "Home", ar: "الرئيسية" },
  professional: { fr: "Professionnels", en: "Businesses", ar: "المحترفون" },
  drivers: { fr: "Chauffeurs & livreurs", en: "Drivers & couriers", ar: "السائقون وعمال التوصيل" },
} satisfies Record<string, Record<Locale, string>>;

// Breadcrumb trail for a deep commercial page -- "name" is already-localized
// copy the caller supplies (no translation here), "page" gives the canonical
// URL via the existing pageRoutes/localizedPath machinery.
export function breadcrumbJsonLd(locale: Locale, crumbs: { name: string; page: SeoPage }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: canonicalUrl(locale, crumb.page),
    })),
  };
}

// The two real, named Android apps -- never claims an iOS release or a
// Play Store listing that doesn't exist; aggregateRating/ratingCount are
// deliberately omitted since no real review data exists yet.
export function mobileApplicationJsonLd(locale: Locale) {
  const copy = seoCopy.download[locale];
  return [
    {
      "@context": "https://schema.org",
      "@type": "MobileApplication",
      name: "Noki Services",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Android",
      url: canonicalUrl(locale, "download"),
      description: copy.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "MobileApplication",
      name: "Noki Driver",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Android",
      url: canonicalUrl(locale, "download"),
      description: copy.description,
    },
  ];
}

// Area-served is Brazzaville -- the one city the site actually claims to
// launch in -- never a wider claim the business hasn't made elsewhere.
//
// Each Service.url now points at its own dedicated consumer page under
// /services/* (servicesContent.ts), not at the homepage or a /professionnel/*
// recruitment page: those pages recruit restaurants/supermarkets/drivers as
// business partners, they do not describe the service to the consumer who
// wants to order or book it.
export function serviceJsonLd(locale: Locale) {
  return SERVICE_SLUGS.map((slug) => {
    const item = SERVICES_COPY[locale].items[slug];
    const page = SERVICE_SEO_PAGE[slug];
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: item.title,
      name: item.title,
      description: item.definition,
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      areaServed: { "@type": "City", name: "Brazzaville" },
      url: canonicalUrl(locale, page),
    };
  });
}

// Per-service FAQPage, matching the FAQ items actually rendered on that
// service's own detail page (ServiceDetailPage) -- kept distinct from
// siteFaqJsonLd (ecosystem-level /faq) and faqJsonLd (COD platform FAQ).
export function serviceFaqJsonLd(locale: Locale, slug: ServiceSlug) {
  const item = SERVICES_COPY[locale].items[slug];
  if (item.faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: item.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function renderJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
