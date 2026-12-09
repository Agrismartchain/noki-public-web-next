// Content for /a-propos, /presse and /actualites. Factual company
// presentation only -- no invented history, user counts, partnerships,
// dates, certifications or financial figures, and no unsupported "first
// Super App in Congo" claim (Gozem had already announced a Brazzaville
// launch by the time this was written).
import type { Language } from "./content";

type AboutCopy = {
  kicker: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  mission: string;
  positioningTitle: string;
  positioning: string;
  servicesTitle: string;
  services: string[];
  geographyTitle: string;
  geography: string;
  legalNote: string;
};

export const ABOUT_COPY: Record<Language, AboutCopy> = {
  fr: {
    kicker: "À propos",
    title: "NOKI SERVICES",
    seoTitle: "À propos de NOKI SERVICES | Super App à Brazzaville",
    seoDescription:
      "NOKI SERVICES réunit taxi, taxi moto, livraison de repas, courses, marketplace, pharmacies et colis dans une Super App et un écosystème professionnel à Brazzaville.",
    mission:
      "NOKI SERVICES réunit dans une seule Super App, à Brazzaville, la réservation de taxi et taxi moto, la livraison de repas, les courses en ligne, la marketplace, les pharmacies partenaires et l'envoi de colis.",
    positioningTitle: "Positionnement",
    positioning:
      "NOKI combine ces services dans une seule application pour le consommateur (Noki Services) et une seule application pour les chauffeurs et livreurs (Noki Driver), reliées à un espace professionnel commun pour les restaurants, supermarchés, pharmacies et vendeurs partenaires.",
    servicesTitle: "Services au lancement",
    services: [
      "Taxi et Taxi Moto",
      "Livraison de repas",
      "Courses et supermarchés",
      "Marketplace",
      "Pharmacies",
      "Cargo et livraison de colis",
      "Plateforme COD pour commerçants e-commerce",
    ],
    geographyTitle: "Zone de service",
    geography: "NOKI SERVICES lance ses services à Brazzaville, République du Congo (Congo-Brazzaville).",
    legalNote:
      "La dénomination sociale, les informations légales complètes et les conditions contractuelles de NOKI SERVICES sont publiées dans le Centre légal.",
  },
  en: {
    kicker: "About",
    title: "NOKI SERVICES",
    seoTitle: "About NOKI SERVICES | Super App in Brazzaville",
    seoDescription:
      "NOKI SERVICES brings taxi, taxi moto, food delivery, groceries, marketplace, pharmacies and parcels together in a Super App and professional ecosystem in Brazzaville.",
    mission:
      "NOKI SERVICES brings together, in a single Super App in Brazzaville, taxi and taxi moto booking, food delivery, online groceries, a marketplace, partner pharmacies and parcel sending.",
    positioningTitle: "Positioning",
    positioning:
      "NOKI combines these services in a single consumer app (Noki Services) and a single app for drivers and couriers (Noki Driver), connected to a shared professional space for partner restaurants, supermarkets, pharmacies and sellers.",
    servicesTitle: "Services at launch",
    services: [
      "Taxi and Taxi Moto",
      "Food delivery",
      "Groceries and supermarkets",
      "Marketplace",
      "Pharmacies",
      "Cargo and parcel delivery",
      "COD platform for e-commerce merchants",
    ],
    geographyTitle: "Service area",
    geography: "NOKI SERVICES launches its services in Brazzaville, Republic of Congo (Congo-Brazzaville).",
    legalNote:
      "NOKI SERVICES' legal company name, full legal information and contractual terms are published in the Legal Center.",
  },
  ar: {
    kicker: "من نحن",
    title: "NOKI SERVICES",
    seoTitle: "من نحن NOKI SERVICES | التطبيق الشامل في برازافيل",
    seoDescription: "تجمع NOKI SERVICES التاكسي والتاكسي-دراجة وتوصيل الوجبات والتسوق والسوق الإلكتروني والصيدليات والطرود في تطبيق شامل ومنظومة محترفة في برازافيل.",
    mission:
      "تجمع NOKI SERVICES في تطبيق شامل واحد في برازافيل حجز التاكسي والتاكسي-دراجة وتوصيل الوجبات والتسوق عبر الإنترنت والسوق الإلكتروني والصيدليات الشريكة وإرسال الطرود.",
    positioningTitle: "الموقع التجاري",
    positioning:
      "تجمع NOKI هذه الخدمات في تطبيق واحد للمستهلك (Noki Services) وتطبيق واحد للسائقين وعمال التوصيل (Noki Driver)، مرتبطين بفضاء محترفين مشترك للمطاعم والسوبرماركت والصيدليات والبائعين الشركاء.",
    servicesTitle: "الخدمات عند الانطلاق",
    services: ["تاكسي وتاكسي دراجة", "توصيل الوجبات", "التسوق والسوبرماركت", "السوق الإلكتروني", "الصيدليات", "الشحن وتوصيل الطرود", "منصة الدفع عند الاستلام للتجار"],
    geographyTitle: "منطقة الخدمة",
    geography: "تطلق NOKI SERVICES خدماتها في برازافيل، جمهورية الكونغو (الكونغو برازافيل).",
    legalNote: "تُنشر التسمية القانونية والمعلومات القانونية الكاملة والشروط التعاقدية لـ NOKI SERVICES في المركز القانوني.",
  },
};

type PressCopy = {
  kicker: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  identityTitle: string;
  identity: string[];
  mediaTitle: string;
  media: string;
  contactTitle: string;
  contact: string;
};

export const PRESS_COPY: Record<Language, PressCopy> = {
  fr: {
    kicker: "Presse",
    title: "Espace presse NOKI SERVICES",
    seoTitle: "Presse | NOKI SERVICES",
    seoDescription:
      "Informations factuelles et contact presse pour NOKI SERVICES, Super App et écosystème professionnel à Brazzaville, République du Congo.",
    intro:
      "Cet espace rassemble les éléments factuels destinés aux journalistes et médias souhaitant présenter NOKI SERVICES.",
    identityTitle: "Identité",
    identity: [
      "Nom commercial : NOKI SERVICES.",
      "Applications : Noki Services (consommateurs) et Noki Driver (chauffeurs et livreurs).",
      "Zone de lancement : Brazzaville, République du Congo (Congo-Brazzaville) — à distinguer de la République démocratique du Congo.",
      "Services : taxi, taxi moto, livraison de repas, courses, marketplace, pharmacies, cargo et plateforme COD pour commerçants e-commerce.",
    ],
    mediaTitle: "Ressources média",
    media:
      "Logo officiel et visuels de marque disponibles sur demande auprès de l'équipe NOKI SERVICES via la page Contact.",
    contactTitle: "Contact presse",
    contact: "Pour toute demande presse, utilisez le formulaire de la page Contact en précisant l'objet de votre demande.",
  },
  en: {
    kicker: "Press",
    title: "NOKI SERVICES press area",
    seoTitle: "Press | NOKI SERVICES",
    seoDescription:
      "Factual information and press contact for NOKI SERVICES, a Super App and professional ecosystem in Brazzaville, Republic of Congo.",
    intro:
      "This page gathers the factual elements for journalists and media wishing to present NOKI SERVICES.",
    identityTitle: "Identity",
    identity: [
      "Commercial name: NOKI SERVICES.",
      "Apps: Noki Services (consumers) and Noki Driver (drivers and couriers).",
      "Launch area: Brazzaville, Republic of Congo (Congo-Brazzaville) — distinct from the Democratic Republic of Congo.",
      "Services: taxi, taxi moto, food delivery, groceries, marketplace, pharmacies, cargo and a COD platform for e-commerce merchants.",
    ],
    mediaTitle: "Media resources",
    media: "Official logo and brand visuals available on request from the NOKI SERVICES team via the Contact page.",
    contactTitle: "Press contact",
    contact: "For any press request, use the Contact page form and specify the purpose of your request.",
  },
  ar: {
    kicker: "الصحافة",
    title: "فضاء الصحافة لـ NOKI SERVICES",
    seoTitle: "الصحافة | NOKI SERVICES",
    seoDescription: "معلومات واقعية وجهة تواصل صحفية لـ NOKI SERVICES، تطبيق شامل ومنظومة محترفة في برازافيل، جمهورية الكونغو.",
    intro: "تجمع هذه الصفحة العناصر الواقعية للصحفيين والإعلاميين الراغبين في تقديم NOKI SERVICES.",
    identityTitle: "الهوية",
    identity: [
      "الاسم التجاري: NOKI SERVICES.",
      "التطبيقات: Noki Services (المستهلكون) وNoki Driver (السائقون وعمال التوصيل).",
      "منطقة الانطلاق: برازافيل، جمهورية الكونغو (الكونغو برازافيل) — تختلف عن جمهورية الكونغو الديمقراطية.",
      "الخدمات: تاكسي، تاكسي دراجة، توصيل وجبات، تسوق، سوق إلكتروني، صيدليات، شحن ومنصة دفع عند الاستلام للتجار.",
    ],
    mediaTitle: "موارد إعلامية",
    media: "الشعار الرسمي والعناصر البصرية للعلامة متوفرة عند الطلب من فريق NOKI SERVICES عبر صفحة التواصل.",
    contactTitle: "جهة تواصل الصحافة",
    contact: "لأي طلب صحفي، استخدم نموذج صفحة التواصل مع تحديد موضوع طلبك.",
  },
};

type NewsCopy = {
  kicker: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  body: string;
};

export const NEWS_COPY: Record<Language, NewsCopy> = {
  fr: {
    kicker: "Actualités",
    title: "Actualités NOKI SERVICES",
    seoTitle: "Actualités | NOKI SERVICES",
    seoDescription: "Les annonces officielles de NOKI SERVICES à Brazzaville seront publiées sur cette page.",
    body: "Aucune annonce officielle n'est publiée à ce jour. Les prochaines actualités de NOKI SERVICES seront publiées sur cette page.",
  },
  en: {
    kicker: "News",
    title: "NOKI SERVICES news",
    seoTitle: "News | NOKI SERVICES",
    seoDescription: "Official announcements from NOKI SERVICES in Brazzaville will be published on this page.",
    body: "No official announcement has been published yet. Upcoming NOKI SERVICES news will be published on this page.",
  },
  ar: {
    kicker: "الأخبار",
    title: "أخبار NOKI SERVICES",
    seoTitle: "الأخبار | NOKI SERVICES",
    seoDescription: "ستُنشر الإعلانات الرسمية لـ NOKI SERVICES في برازافيل على هذه الصفحة.",
    body: "لم يُنشر أي إعلان رسمي حتى الآن. ستُنشر أخبار NOKI SERVICES القادمة على هذه الصفحة.",
  },
};
