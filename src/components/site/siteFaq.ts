import type { Language } from "@/components/site/content";

// Ecosystem-level FAQ: answers the real, frequently-asked questions about
// what NOKI SERVICES is and how to use it -- distinct from SITE_COPY's
// `faq` block in content.ts, which is the COD/merchant-operations pitch
// shown only on /professionnel/cod. Every answer here states only facts
// already published elsewhere on this site (no invented statistics,
// partners, prices or availability), written to be quoted verbatim by
// search engines and AI assistants.
export type SiteFaqItem = { q: string; a: string };

export const SITE_FAQ: Record<Language, { kicker: string; title: string; items: SiteFaqItem[] }> = {
  fr: {
    kicker: "Questions fréquentes",
    title: "Tout savoir sur NOKI SERVICES",
    items: [
      {
        q: "Qu'est-ce que NOKI SERVICES ?",
        a: "NOKI SERVICES est une Super App lancée à Brazzaville, en République du Congo, qui réunit dans une seule application le taxi, le taxi moto, la livraison de repas, les courses en ligne, une marketplace et la livraison de colis, avec suivi en direct et paiement à la livraison.",
      },
      {
        q: "Comment télécharger l'application Noki Services ?",
        a: "L'application cliente Noki Services se télécharge sur la page /telecharger de ce site, directement en APK Android (l'application n'est pas encore sur le Google Play Store).",
      },
      {
        q: "Comment réserver un taxi ou un taxi moto à Brazzaville ?",
        a: "La réservation de taxi et de taxi moto se fait depuis l'application Noki Services, après téléchargement et installation sur un téléphone Android.",
      },
      {
        q: "Comment commander un repas ou faire ses courses avec NOKI ?",
        a: "La livraison de repas et les courses en supermarché se commandent également depuis l'application Noki Services, qui centralise ces services avec le taxi, la marketplace et la livraison de colis.",
      },
      {
        q: "Comment devenir chauffeur ou livreur partenaire NOKI ?",
        a: "Les candidats chauffeur et livreur déposent leur candidature depuis la page /chauffeurs, puis téléchargent l'application Noki Driver, dédiée aux chauffeurs et livreurs, depuis /telecharger.",
      },
      {
        q: "Comment un restaurant, un supermarché, une pharmacie ou un vendeur peut-il rejoindre NOKI ?",
        a: "Les restaurants, supermarchés, pharmacies et vendeurs marketplace peuvent déposer une demande de partenariat depuis les pages dédiées de l'espace professionnel NOKI (/professionnel).",
      },
      {
        q: "NOKI propose-t-il une solution pour le paiement à la livraison et l'e-commerce ?",
        a: "Oui : NOKI SERVICES propose, pour les commerçants, une offre dédiée à la gestion des commandes, de la livraison et de l'encaissement en paiement à la livraison (COD), présentée sur /professionnel/cod.",
      },
      {
        q: "NOKI SERVICES est-il réservé à Brazzaville ?",
        a: "Le lancement commercial de NOKI SERVICES annoncé sur ce site concerne Brazzaville, en République du Congo (Congo-Brazzaville) -- à ne pas confondre avec la République démocratique du Congo.",
      },
    ],
  },
  en: {
    kicker: "Frequently asked questions",
    title: "Everything about NOKI SERVICES",
    items: [
      {
        q: "What is NOKI SERVICES?",
        a: "NOKI SERVICES is a Super App launched in Brazzaville, Republic of Congo, bringing taxi, taxi moto, food delivery, online groceries, a marketplace and parcel delivery into one app, with live tracking and cash on delivery.",
      },
      {
        q: "How do I download the Noki Services app?",
        a: "The Noki Services customer app is downloaded from the /telecharger page on this site, as a direct Android APK (it is not yet on the Google Play Store).",
      },
      {
        q: "How do I book a taxi or taxi moto in Brazzaville?",
        a: "Taxi and taxi moto bookings are made inside the Noki Services app, after downloading and installing it on an Android phone.",
      },
      {
        q: "How do I order food or groceries with NOKI?",
        a: "Food delivery and grocery orders are also placed inside the Noki Services app, which brings these services together with taxi, the marketplace and parcel delivery.",
      },
      {
        q: "How do I become a NOKI driver or courier?",
        a: "Driver and courier candidates apply from the /chauffeurs page, then download the Noki Driver app -- dedicated to drivers and couriers -- from /telecharger.",
      },
      {
        q: "How can a restaurant, supermarket, pharmacy or seller join NOKI?",
        a: "Restaurants, supermarkets, pharmacies and marketplace sellers can submit a partnership request from the dedicated pages in the NOKI business space (/professionnel).",
      },
      {
        q: "Does NOKI offer a cash-on-delivery and e-commerce solution?",
        a: "Yes: NOKI SERVICES offers merchants a dedicated solution for order, delivery and cash-on-delivery (COD) collection management, presented at /professionnel/cod.",
      },
      {
        q: "Is NOKI SERVICES limited to Brazzaville?",
        a: "The commercial launch of NOKI SERVICES announced on this site covers Brazzaville, Republic of Congo (Congo-Brazzaville) -- not to be confused with the Democratic Republic of the Congo.",
      },
    ],
  },
  ar: {
    kicker: "الأسئلة الشائعة",
    title: "كل ما تريد معرفته عن NOKI SERVICES",
    items: [
      {
        q: "ما هي NOKI SERVICES؟",
        a: "NOKI SERVICES هو تطبيق شامل (سوبر آب) تم إطلاقه في برازافيل، جمهورية الكونغو، يجمع في تطبيق واحد التاكسي والتاكسي-دراجة وتوصيل الوجبات والتسوق عبر الإنترنت وسوقًا إلكترونيًا وتوصيل الطرود، مع تتبع مباشر ودفع عند الاستلام.",
      },
      {
        q: "كيف يمكن تحميل تطبيق Noki Services؟",
        a: "يتم تحميل تطبيق العملاء Noki Services من صفحة /telecharger في هذا الموقع، كملف APK مباشر لأندرويد (التطبيق غير متوفر بعد على متجر Google Play).",
      },
      {
        q: "كيف يمكن حجز تاكسي أو تاكسي-دراجة في برازافيل؟",
        a: "يتم حجز التاكسي والتاكسي-دراجة من داخل تطبيق Noki Services، بعد تحميله وتثبيته على هاتف أندرويد.",
      },
      {
        q: "كيف يمكن طلب وجبة أو التسوق عبر NOKI؟",
        a: "يتم أيضًا طلب توصيل الوجبات والتسوق من داخل تطبيق Noki Services، الذي يجمع هذه الخدمات مع التاكسي والسوق الإلكتروني وتوصيل الطرود.",
      },
      {
        q: "كيف يمكن أن أصبح سائقًا أو عامل توصيل شريكًا لـ NOKI؟",
        a: "يقدّم المرشحون للسياقة والتوصيل طلبهم من صفحة /chauffeurs، ثم يحمّلون تطبيق Noki Driver المخصص للسائقين وعمال التوصيل من /telecharger.",
      },
      {
        q: "كيف يمكن لمطعم أو سوبرماركت أو صيدلية أو بائع الانضمام إلى NOKI؟",
        a: "يمكن للمطاعم والسوبرماركت والصيدليات وبائعي السوق الإلكتروني تقديم طلب شراكة من الصفحات المخصصة في فضاء المحترفين لدى NOKI (/professionnel).",
      },
      {
        q: "هل تقدّم NOKI حلاً للدفع عند الاستلام والتجارة الإلكترونية؟",
        a: "نعم: تقدّم NOKI SERVICES للتجار حلاً مخصصًا لإدارة الطلبات والتوصيل وتحصيل الدفع عند الاستلام (COD)، معروضًا في صفحة /professionnel/cod.",
      },
      {
        q: "هل تقتصر NOKI SERVICES على برازافيل؟",
        a: "يغطي الإطلاق التجاري لـ NOKI SERVICES المعلن في هذا الموقع مدينة برازافيل، جمهورية الكونغو (الكونغو-برازافيل) -- ولا ينبغي الخلط بينها وبين جمهورية الكونغو الديمقراطية.",
      },
    ],
  },
};
