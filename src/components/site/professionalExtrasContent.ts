// Content for /professionnel/ads and /professionnel/academy. Describes only
// verified, already-implied capabilities (partners can be promoted to
// consumers; partners get onboarding support) -- no invented pricing,
// placements, certifications or course catalog.
import type { Language } from "./content";

type SimplePageCopy = {
  kicker: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  points: string[];
  ctaLabel: string;
  ctaHref: "/professionnel";
};

export const ADS_COPY: Record<Language, SimplePageCopy> = {
  fr: {
    kicker: "NOKI Ads",
    title: "NOKI Ads — mettre en avant votre commerce",
    seoTitle: "NOKI Ads | Mettre en avant votre commerce sur NOKI",
    seoDescription:
      "NOKI Ads permet aux restaurants, supermarchés, pharmacies et vendeurs partenaires de mettre en avant leur commerce auprès des consommateurs de Noki Services.",
    intro:
      "NOKI Ads est l'offre de mise en avant commerciale réservée aux partenaires professionnels référencés sur NOKI SERVICES : restaurants, supermarchés, pharmacies et vendeurs marketplace.",
    points: [
      "Réservé aux commerçants déjà référencés sur l'espace professionnel NOKI.",
      "Objectif : améliorer la visibilité d'un commerce auprès des consommateurs de l'application Noki Services.",
      "Les modalités précises (emplacements, tarifs, formats) sont définies avec l'équipe NOKI au moment de la mise en place.",
    ],
    ctaLabel: "Découvrir l'espace professionnel",
    ctaHref: "/professionnel",
  },
  en: {
    kicker: "NOKI Ads",
    title: "NOKI Ads — promote your business",
    seoTitle: "NOKI Ads | Promote your business on NOKI",
    seoDescription:
      "NOKI Ads lets partner restaurants, supermarkets, pharmacies and sellers promote their business to Noki Services consumers.",
    intro:
      "NOKI Ads is the promotional offer reserved for business partners already listed on NOKI SERVICES: restaurants, supermarkets, pharmacies and marketplace sellers.",
    points: [
      "Reserved for merchants already listed on the NOKI professional space.",
      "Goal: improve a business's visibility to Noki Services consumers.",
      "Exact terms (placements, pricing, formats) are set with the NOKI team when setting it up.",
    ],
    ctaLabel: "Discover the professional space",
    ctaHref: "/professionnel",
  },
  ar: {
    kicker: "NOKI Ads",
    title: "NOKI Ads — الترويج لنشاطك التجاري",
    seoTitle: "NOKI Ads | الترويج لنشاطك التجاري على NOKI",
    seoDescription: "تتيح NOKI Ads للمطاعم والسوبرماركت والصيدليات والبائعين الشركاء الترويج لنشاطهم التجاري لدى مستخدمي Noki Services.",
    intro: "NOKI Ads هي عرض الترويج التجاري المخصص للشركاء المحترفين المسجلين في NOKI SERVICES: المطاعم والسوبرماركت والصيدليات وبائعو السوق الإلكتروني.",
    points: [
      "مخصص للتجار المسجلين مسبقًا في فضاء المحترفين لدى NOKI.",
      "الهدف: تحسين ظهور النشاط التجاري لدى مستخدمي تطبيق Noki Services.",
      "تُحدد الشروط الدقيقة (المواقع، الأسعار، الصيغ) مع فريق NOKI عند الإعداد.",
    ],
    ctaLabel: "اكتشف فضاء المحترفين",
    ctaHref: "/professionnel",
  },
};

export const ACADEMY_COPY: Record<Language, SimplePageCopy> = {
  fr: {
    kicker: "NOKI Academy",
    title: "NOKI Academy — accompagner les partenaires",
    seoTitle: "NOKI Academy | Accompagnement des partenaires NOKI",
    seoDescription:
      "NOKI Academy accompagne les chauffeurs, livreurs et commerçants partenaires dans la prise en main des outils et des bonnes pratiques NOKI à Brazzaville.",
    intro:
      "NOKI Academy regroupe l'accompagnement proposé aux chauffeurs, livreurs et commerçants partenaires pour bien démarrer sur NOKI SERVICES.",
    points: [
      "Prise en main de l'application Noki Driver pour les chauffeurs et livreurs.",
      "Prise en main de l'espace professionnel pour les restaurants, supermarchés, pharmacies et vendeurs.",
      "Le contenu précis de l'accompagnement est communiqué aux partenaires validés par l'équipe NOKI.",
    ],
    ctaLabel: "Devenir partenaire NOKI",
    ctaHref: "/professionnel",
  },
  en: {
    kicker: "NOKI Academy",
    title: "NOKI Academy — supporting partners",
    seoTitle: "NOKI Academy | Support for NOKI partners",
    seoDescription:
      "NOKI Academy supports partner drivers, couriers and merchants in getting started with NOKI's tools and best practices in Brazzaville.",
    intro:
      "NOKI Academy groups the support offered to partner drivers, couriers and merchants to get started on NOKI SERVICES.",
    points: [
      "Getting started with the Noki Driver app for drivers and couriers.",
      "Getting started with the professional space for restaurants, supermarkets, pharmacies and sellers.",
      "The exact content of the support is shared with partners once approved by the NOKI team.",
    ],
    ctaLabel: "Become a NOKI partner",
    ctaHref: "/professionnel",
  },
  ar: {
    kicker: "NOKI Academy",
    title: "NOKI Academy — دعم الشركاء",
    seoTitle: "NOKI Academy | دعم شركاء NOKI",
    seoDescription: "تدعم NOKI Academy السائقين وعمال التوصيل والتجار الشركاء في التعرف على أدوات وممارسات NOKI في برازافيل.",
    intro: "تجمع NOKI Academy الدعم المقدم للسائقين وعمال التوصيل والتجار الشركاء للانطلاق بثقة على NOKI SERVICES.",
    points: [
      "التعرف على تطبيق Noki Driver للسائقين وعمال التوصيل.",
      "التعرف على فضاء المحترفين للمطاعم والسوبرماركت والصيدليات والبائعين.",
      "يتم تبليغ المحتوى الدقيق للدعم للشركاء بعد اعتمادهم من فريق NOKI.",
    ],
    ctaLabel: "كن شريكًا لـ NOKI",
    ctaHref: "/professionnel",
  },
};
