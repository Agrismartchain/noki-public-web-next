// Dedicated consumer-facing content for each NOKI service -- distinct from
// the /professionnel/* pages, which recruit restaurants/supermarkets/drivers
// as business partners. These pages describe the service to the consumer who
// wants to order or book it, so Service JSON-LD and the hub cards have a real
// consumer destination to link to instead of the homepage or a partner form.
import type { Language } from "./content";

export const SERVICE_SLUGS = [
  "taxi",
  "taxi-moto",
  "food",
  "courses",
  "marketplace",
  "pharmacies",
  "cargo",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export type ServiceItem = {
  kicker: string;
  title: string;
  definition: string;
  seoTitle: string;
  seoDescription: string;
  benefits: string[];
  howTo: string[];
  coverage: string;
  professionalHref?: "/professionnel/restaurants" | "/professionnel/supermarches" | "/professionnel/pharmacies" | "/professionnel/vendeurs" | "/chauffeurs/taxi" | "/chauffeurs/livreur";
  professionalLabel?: string;
  image: string;
  faqs: { q: string; a: string }[];
};

type ServicesCopy = {
  hubKicker: string;
  hubTitle: string;
  hubBody: string;
  downloadCta: string;
  professionalCtaPrefix: string;
  faqTitle: string;
  items: Record<ServiceSlug, ServiceItem>;
};

export const SERVICES_COPY: Record<Language, ServicesCopy> = {
  fr: {
    hubKicker: "Services NOKI",
    hubTitle: "Tous les services NOKI à Brazzaville",
    hubBody:
      "Taxi, taxi moto, livraison de repas, courses, marketplace, pharmacies et colis : chaque service NOKI se commande depuis l'application Noki Services.",
    downloadCta: "Télécharger Noki Services",
    professionalCtaPrefix: "Vous êtes professionnel ?",
    faqTitle: "Questions fréquentes",
    items: {
      taxi: {
        kicker: "Mobilité",
        title: "Taxi à Brazzaville",
        definition:
          "Le service Taxi de NOKI permet de réserver une course en voiture depuis l'application Noki Services, avec suivi du trajet en direct et paiement à l'arrivée.",
        seoTitle: "Taxi à Brazzaville | Réserver avec Noki Services",
        seoDescription:
          "Réservez un taxi à Brazzaville avec l'application Noki Services : suivi du trajet en direct, paiement à la livraison. Téléchargez l'application pour commander.",
        benefits: [
          "Réservation directement depuis l'application, sans appel téléphonique.",
          "Suivi du chauffeur en direct jusqu'à l'arrivée.",
          "Paiement à la livraison.",
        ],
        howTo: [
          "Téléchargez et installez Noki Services.",
          "Créez votre compte et indiquez votre point de départ et votre destination à Brazzaville.",
          "Confirmez la course et suivez l'arrivée du chauffeur.",
        ],
        coverage: "Service disponible à Brazzaville, République du Congo.",
        professionalHref: "/chauffeurs/taxi",
        professionalLabel: "Devenir chauffeur taxi partenaire",
        image: "/assets/hero/hero-taxi-mobilite.webp",
        faqs: [
          {
            q: "Comment réserver un taxi à Brazzaville avec NOKI ?",
            a: "Ouvrez l'application Noki Services, indiquez votre point de départ et votre destination, puis confirmez la course. Un chauffeur partenaire vous est assigné et vous pouvez suivre son arrivée en direct.",
          },
          {
            q: "Comment paie-t-on la course ?",
            a: "Le paiement se fait à la livraison, directement auprès du chauffeur, selon les modalités affichées dans l'application.",
          },
        ],
      },
      "taxi-moto": {
        kicker: "Mobilité",
        title: "Taxi Moto à Brazzaville",
        definition:
          "Le service Taxi Moto de NOKI permet de réserver une course à moto depuis l'application Noki Services, une alternative rapide pour se déplacer à Brazzaville.",
        seoTitle: "Taxi Moto à Brazzaville | Réserver avec Noki Services",
        seoDescription:
          "Réservez un taxi moto à Brazzaville avec Noki Services : réservation dans l'application, suivi en direct, paiement à la livraison.",
        benefits: [
          "Alternative rapide au taxi voiture pour les courts trajets.",
          "Réservation et suivi depuis l'application Noki Services.",
          "Paiement à la livraison.",
        ],
        howTo: [
          "Téléchargez et installez Noki Services.",
          "Sélectionnez Taxi Moto et indiquez votre trajet à Brazzaville.",
          "Confirmez et suivez l'arrivée du chauffeur.",
        ],
        coverage: "Service disponible à Brazzaville, République du Congo.",
        professionalHref: "/chauffeurs/taxi",
        professionalLabel: "Devenir chauffeur taxi moto partenaire",
        image: "/assets/hero/hero-taxi-mobilite.webp",
        faqs: [
          {
            q: "Le taxi moto est-il disponible partout à Brazzaville ?",
            a: "La disponibilité dépend des chauffeurs partenaires connectés au moment de la demande, dans le périmètre de lancement à Brazzaville.",
          },
        ],
      },
      food: {
        kicker: "Livraison de repas",
        title: "Livraison de repas à Brazzaville",
        definition:
          "Le service Food de NOKI permet de commander auprès de restaurants partenaires à Brazzaville et de se faire livrer, avec suivi de la commande en direct depuis Noki Services.",
        seoTitle: "Livraison de repas à Brazzaville | Noki Services",
        seoDescription:
          "Commandez auprès de restaurants partenaires à Brazzaville avec Noki Services : suivi de la commande en direct et paiement à la livraison.",
        benefits: [
          "Commande auprès de restaurants partenaires référencés sur l'application.",
          "Suivi de la préparation et de la livraison en direct.",
          "Paiement à la livraison.",
        ],
        howTo: [
          "Téléchargez et installez Noki Services.",
          "Choisissez un restaurant partenaire et composez votre commande.",
          "Suivez la préparation puis la livraison jusqu'à votre adresse.",
        ],
        coverage: "Service disponible à Brazzaville, République du Congo, selon les restaurants partenaires actifs.",
        professionalHref: "/professionnel/restaurants",
        professionalLabel: "Référencer votre restaurant",
        image: "/assets/hero/hero-food-delivery.webp",
        faqs: [
          {
            q: "Comment commander un repas à Brazzaville avec NOKI ?",
            a: "Ouvrez Noki Services, choisissez un restaurant partenaire proche de vous, composez votre commande et validez. Vous suivez ensuite la préparation puis la livraison dans l'application.",
          },
        ],
      },
      courses: {
        kicker: "Courses",
        title: "Courses et supermarchés à Brazzaville",
        definition:
          "Le service Courses de NOKI permet de commander des produits auprès de supermarchés partenaires à Brazzaville et de se faire livrer via Noki Services.",
        seoTitle: "Courses et supermarchés à Brazzaville | Noki Services",
        seoDescription:
          "Commandez vos courses auprès de supermarchés partenaires à Brazzaville avec Noki Services : suivi en direct et paiement à la livraison.",
        benefits: [
          "Commande auprès de supermarchés partenaires référencés sur l'application.",
          "Suivi de la livraison en direct.",
          "Paiement à la livraison.",
        ],
        howTo: [
          "Téléchargez et installez Noki Services.",
          "Choisissez un supermarché partenaire et composez votre liste de courses.",
          "Suivez la livraison jusqu'à votre adresse.",
        ],
        coverage: "Service disponible à Brazzaville, République du Congo, selon les supermarchés partenaires actifs.",
        professionalHref: "/professionnel/supermarches",
        professionalLabel: "Référencer votre supermarché",
        image: "/assets/hero/hero-courses-supermarche.webp",
        faqs: [
          {
            q: "Comment faire ses courses à Brazzaville avec NOKI ?",
            a: "Ouvrez Noki Services, choisissez un supermarché partenaire, composez votre commande et validez. La livraison est suivie en direct dans l'application.",
          },
        ],
      },
      marketplace: {
        kicker: "Marketplace",
        title: "Marketplace à Brazzaville",
        definition:
          "La Marketplace NOKI réunit des vendeurs partenaires à Brazzaville ; les clients commandent via Noki Services et peuvent payer à la livraison.",
        seoTitle: "Marketplace Congo-Brazzaville | Noki Services",
        seoDescription:
          "Découvrez la marketplace de vendeurs partenaires à Brazzaville sur Noki Services : commande et paiement à la livraison.",
        benefits: [
          "Accès à des vendeurs partenaires référencés sur l'application.",
          "Paiement à la livraison disponible selon le vendeur.",
          "Suivi de la commande dans l'application.",
        ],
        howTo: [
          "Téléchargez et installez Noki Services.",
          "Parcourez la marketplace et choisissez un vendeur partenaire.",
          "Validez votre commande et suivez la livraison.",
        ],
        coverage: "Service disponible à Brazzaville, République du Congo, selon les vendeurs partenaires actifs.",
        professionalHref: "/professionnel/vendeurs",
        professionalLabel: "Vendre sur la marketplace NOKI",
        image: "/assets/hero/hero-merchants-partners.webp",
        faqs: [
          {
            q: "Qui peut vendre sur la marketplace NOKI ?",
            a: "Les vendeurs partenaires inscrits via l'espace professionnel NOKI, après validation de leur dossier.",
          },
        ],
      },
      pharmacies: {
        kicker: "Santé",
        title: "Pharmacies à Brazzaville",
        definition:
          "Le service Pharmacies de NOKI permet de commander auprès de pharmacies partenaires à Brazzaville et de se faire livrer via Noki Services.",
        seoTitle: "Pharmacies partenaires à Brazzaville | Noki Services",
        seoDescription:
          "Commandez auprès de pharmacies partenaires à Brazzaville avec Noki Services : suivi de la livraison et paiement à la livraison.",
        benefits: [
          "Accès à des pharmacies partenaires référencées sur l'application.",
          "Suivi de la livraison en direct.",
          "Paiement à la livraison.",
        ],
        howTo: [
          "Téléchargez et installez Noki Services.",
          "Choisissez une pharmacie partenaire proche de vous.",
          "Validez votre commande et suivez la livraison.",
        ],
        coverage: "Service disponible à Brazzaville, République du Congo, selon les pharmacies partenaires actives.",
        professionalHref: "/professionnel/pharmacies",
        professionalLabel: "Référencer votre pharmacie",
        image: "/assets/hero/hero-merchants-partners.webp",
        faqs: [
          {
            q: "NOKI livre-t-il des médicaments sur ordonnance ?",
            a: "Les modalités exactes de traitement des ordonnances dépendent de chaque pharmacie partenaire et restent encadrées par la réglementation applicable ; vérifiez auprès de la pharmacie choisie dans l'application.",
          },
        ],
      },
      cargo: {
        kicker: "Transport de colis",
        title: "Cargo et livraison de colis à Brazzaville",
        definition:
          "Le service Cargo de NOKI permet d'envoyer un colis à Brazzaville via un chauffeur ou livreur partenaire, avec suivi en direct depuis Noki Services.",
        seoTitle: "Livraison de colis et Cargo à Brazzaville | Noki Services",
        seoDescription:
          "Envoyez un colis à Brazzaville avec Noki Services : prise en charge par un livreur partenaire, suivi en direct, paiement à la livraison.",
        benefits: [
          "Prise en charge d'un colis par un chauffeur ou livreur partenaire.",
          "Suivi du trajet en direct jusqu'à la remise.",
          "Paiement à la livraison.",
        ],
        howTo: [
          "Téléchargez et installez Noki Services.",
          "Indiquez l'adresse de retrait et de livraison du colis à Brazzaville.",
          "Suivez le trajet jusqu'à la remise au destinataire.",
        ],
        coverage: "Service disponible à Brazzaville, République du Congo.",
        professionalHref: "/chauffeurs/livreur",
        professionalLabel: "Devenir livreur partenaire",
        image: "/assets/hero/hero-taxi-mobilite.webp",
        faqs: [
          {
            q: "Quelle taille de colis NOKI peut-il livrer ?",
            a: "La capacité dépend du moyen de transport du livreur partenaire assigné ; les limites exactes sont indiquées dans l'application au moment de la demande.",
          },
        ],
      },
    },
  },
  en: {
    hubKicker: "NOKI services",
    hubTitle: "Every NOKI service in Brazzaville",
    hubBody:
      "Taxi, taxi moto, food delivery, groceries, marketplace, pharmacies and parcels: every NOKI service is ordered from the Noki Services app.",
    downloadCta: "Download Noki Services",
    professionalCtaPrefix: "Are you a business?",
    faqTitle: "Frequently asked questions",
    items: {
      taxi: {
        kicker: "Mobility",
        title: "Taxi in Brazzaville",
        definition:
          "NOKI's Taxi service lets you book a car ride from the Noki Services app, with live trip tracking and cash payment on arrival.",
        seoTitle: "Taxi in Brazzaville | Book with Noki Services",
        seoDescription:
          "Book a taxi in Brazzaville with the Noki Services app: live trip tracking, cash on delivery. Download the app to order.",
        benefits: [
          "Book directly from the app, no phone call needed.",
          "Live driver tracking until arrival.",
          "Cash on delivery.",
        ],
        howTo: [
          "Download and install Noki Services.",
          "Create your account and set your pickup point and destination in Brazzaville.",
          "Confirm the ride and track the driver's arrival.",
        ],
        coverage: "Available in Brazzaville, Republic of Congo.",
        professionalHref: "/chauffeurs/taxi",
        professionalLabel: "Become a partner taxi driver",
        image: "/assets/hero/hero-taxi-mobilite.webp",
        faqs: [
          {
            q: "How do I book a taxi in Brazzaville with NOKI?",
            a: "Open the Noki Services app, set your pickup point and destination, then confirm the ride. A partner driver is assigned and you can track their arrival live.",
          },
          {
            q: "How do I pay for the ride?",
            a: "Payment is cash on delivery, directly to the driver, under the terms shown in the app.",
          },
        ],
      },
      "taxi-moto": {
        kicker: "Mobility",
        title: "Taxi Moto in Brazzaville",
        definition:
          "NOKI's Taxi Moto service lets you book a motorbike ride from the Noki Services app, a fast alternative for getting around Brazzaville.",
        seoTitle: "Taxi Moto in Brazzaville | Book with Noki Services",
        seoDescription:
          "Book a taxi moto in Brazzaville with Noki Services: in-app booking, live tracking, cash on delivery.",
        benefits: [
          "Fast alternative to a car taxi for short trips.",
          "Booking and tracking from the Noki Services app.",
          "Cash on delivery.",
        ],
        howTo: [
          "Download and install Noki Services.",
          "Select Taxi Moto and set your route in Brazzaville.",
          "Confirm and track the driver's arrival.",
        ],
        coverage: "Available in Brazzaville, Republic of Congo.",
        professionalHref: "/chauffeurs/taxi",
        professionalLabel: "Become a partner taxi moto driver",
        image: "/assets/hero/hero-taxi-mobilite.webp",
        faqs: [
          {
            q: "Is taxi moto available everywhere in Brazzaville?",
            a: "Availability depends on partner drivers connected at the time of the request, within the Brazzaville launch area.",
          },
        ],
      },
      food: {
        kicker: "Food delivery",
        title: "Food delivery in Brazzaville",
        definition:
          "NOKI's Food service lets you order from partner restaurants in Brazzaville and have it delivered, with live order tracking in Noki Services.",
        seoTitle: "Food delivery in Brazzaville | Noki Services",
        seoDescription:
          "Order from partner restaurants in Brazzaville with Noki Services: live order tracking and cash on delivery.",
        benefits: [
          "Order from partner restaurants listed in the app.",
          "Live tracking of preparation and delivery.",
          "Cash on delivery.",
        ],
        howTo: [
          "Download and install Noki Services.",
          "Choose a partner restaurant and build your order.",
          "Track preparation and delivery to your address.",
        ],
        coverage: "Available in Brazzaville, Republic of Congo, depending on active partner restaurants.",
        professionalHref: "/professionnel/restaurants",
        professionalLabel: "List your restaurant",
        image: "/assets/hero/hero-food-delivery.webp",
        faqs: [
          {
            q: "How do I order food in Brazzaville with NOKI?",
            a: "Open Noki Services, choose a nearby partner restaurant, build your order and confirm. You then track preparation and delivery in the app.",
          },
        ],
      },
      courses: {
        kicker: "Groceries",
        title: "Groceries and supermarkets in Brazzaville",
        definition:
          "NOKI's Groceries service lets you order from partner supermarkets in Brazzaville and have it delivered through Noki Services.",
        seoTitle: "Groceries and supermarkets in Brazzaville | Noki Services",
        seoDescription:
          "Order groceries from partner supermarkets in Brazzaville with Noki Services: live tracking and cash on delivery.",
        benefits: [
          "Order from partner supermarkets listed in the app.",
          "Live delivery tracking.",
          "Cash on delivery.",
        ],
        howTo: [
          "Download and install Noki Services.",
          "Choose a partner supermarket and build your grocery list.",
          "Track the delivery to your address.",
        ],
        coverage: "Available in Brazzaville, Republic of Congo, depending on active partner supermarkets.",
        professionalHref: "/professionnel/supermarches",
        professionalLabel: "List your supermarket",
        image: "/assets/hero/hero-courses-supermarche.webp",
        faqs: [
          {
            q: "How do I order groceries in Brazzaville with NOKI?",
            a: "Open Noki Services, choose a partner supermarket, build your order and confirm. Delivery is tracked live in the app.",
          },
        ],
      },
      marketplace: {
        kicker: "Marketplace",
        title: "Marketplace in Brazzaville",
        definition:
          "The NOKI Marketplace brings together partner sellers in Brazzaville; customers order through Noki Services and can pay cash on delivery.",
        seoTitle: "Congo-Brazzaville marketplace | Noki Services",
        seoDescription:
          "Discover the partner seller marketplace in Brazzaville on Noki Services: order and pay cash on delivery.",
        benefits: [
          "Access to partner sellers listed in the app.",
          "Cash on delivery available depending on the seller.",
          "Order tracking in the app.",
        ],
        howTo: [
          "Download and install Noki Services.",
          "Browse the marketplace and choose a partner seller.",
          "Confirm your order and track the delivery.",
        ],
        coverage: "Available in Brazzaville, Republic of Congo, depending on active partner sellers.",
        professionalHref: "/professionnel/vendeurs",
        professionalLabel: "Sell on the NOKI marketplace",
        image: "/assets/hero/hero-merchants-partners.webp",
        faqs: [
          {
            q: "Who can sell on the NOKI marketplace?",
            a: "Partner sellers registered through the NOKI professional space, once their application is approved.",
          },
        ],
      },
      pharmacies: {
        kicker: "Health",
        title: "Pharmacies in Brazzaville",
        definition:
          "NOKI's Pharmacies service lets you order from partner pharmacies in Brazzaville and have it delivered through Noki Services.",
        seoTitle: "Partner pharmacies in Brazzaville | Noki Services",
        seoDescription:
          "Order from partner pharmacies in Brazzaville with Noki Services: live delivery tracking and cash on delivery.",
        benefits: [
          "Access to partner pharmacies listed in the app.",
          "Live delivery tracking.",
          "Cash on delivery.",
        ],
        howTo: [
          "Download and install Noki Services.",
          "Choose a nearby partner pharmacy.",
          "Confirm your order and track the delivery.",
        ],
        coverage: "Available in Brazzaville, Republic of Congo, depending on active partner pharmacies.",
        professionalHref: "/professionnel/pharmacies",
        professionalLabel: "List your pharmacy",
        image: "/assets/hero/hero-merchants-partners.webp",
        faqs: [
          {
            q: "Does NOKI deliver prescription medicine?",
            a: "Exact handling of prescriptions depends on each partner pharmacy and remains subject to applicable regulation; check with the chosen pharmacy in the app.",
          },
        ],
      },
      cargo: {
        kicker: "Parcel delivery",
        title: "Cargo and parcel delivery in Brazzaville",
        definition:
          "NOKI's Cargo service lets you send a parcel in Brazzaville through a partner driver or courier, with live tracking in Noki Services.",
        seoTitle: "Parcel delivery and Cargo in Brazzaville | Noki Services",
        seoDescription:
          "Send a parcel in Brazzaville with Noki Services: picked up by a partner courier, live tracking, cash on delivery.",
        benefits: [
          "Parcel pickup by a partner driver or courier.",
          "Live trip tracking until hand-off.",
          "Cash on delivery.",
        ],
        howTo: [
          "Download and install Noki Services.",
          "Enter the pickup and delivery address in Brazzaville.",
          "Track the trip until the parcel is handed over.",
        ],
        coverage: "Available in Brazzaville, Republic of Congo.",
        professionalHref: "/chauffeurs/livreur",
        professionalLabel: "Become a partner courier",
        image: "/assets/hero/hero-taxi-mobilite.webp",
        faqs: [
          {
            q: "What parcel size can NOKI deliver?",
            a: "Capacity depends on the assigned partner courier's vehicle; exact limits are shown in the app at the time of the request.",
          },
        ],
      },
    },
  },
  ar: {
    hubKicker: "خدمات NOKI",
    hubTitle: "جميع خدمات NOKI في برازافيل",
    hubBody:
      "تاكسي، تاكسي دراجة، توصيل وجبات، تسوق، سوق إلكتروني، صيدليات وطرود: كل خدمة من NOKI تُطلب من تطبيق Noki Services.",
    downloadCta: "تحميل Noki Services",
    professionalCtaPrefix: "هل أنت تاجر أو مقدّم خدمة؟",
    faqTitle: "الأسئلة الشائعة",
    items: {
      taxi: {
        kicker: "التنقل",
        title: "تاكسي في برازافيل",
        definition:
          "تتيح خدمة التاكسي من NOKI حجز رحلة بسيارة من تطبيق Noki Services، مع تتبع مباشر للرحلة ودفع عند الوصول.",
        seoTitle: "تاكسي في برازافيل | الحجز عبر Noki Services",
        seoDescription: "احجز تاكسي في برازافيل عبر تطبيق Noki Services: تتبع مباشر للرحلة ودفع عند الاستلام. حمّل التطبيق للطلب.",
        benefits: [
          "الحجز مباشرة من التطبيق دون الحاجة إلى مكالمة هاتفية.",
          "تتبع السائق مباشرة حتى الوصول.",
          "الدفع عند الاستلام.",
        ],
        howTo: [
          "حمّل وثبّت تطبيق Noki Services.",
          "أنشئ حسابك وحدد نقطة الانطلاق والوجهة في برازافيل.",
          "أكد الرحلة وتابع وصول السائق.",
        ],
        coverage: "الخدمة متاحة في برازافيل، جمهورية الكونغو.",
        professionalHref: "/chauffeurs/taxi",
        professionalLabel: "كن سائق تاكسي شريكًا",
        image: "/assets/hero/hero-taxi-mobilite.webp",
        faqs: [
          {
            q: "كيف أحجز تاكسي في برازافيل عبر NOKI؟",
            a: "افتح تطبيق Noki Services، حدد نقطة الانطلاق والوجهة، ثم أكد الرحلة. يتم تعيين سائق شريك ويمكنك تتبع وصوله مباشرة.",
          },
          { q: "كيف يتم الدفع مقابل الرحلة؟", a: "يتم الدفع عند الاستلام مباشرة للسائق، وفق الشروط المعروضة في التطبيق." },
        ],
      },
      "taxi-moto": {
        kicker: "التنقل",
        title: "تاكسي دراجة في برازافيل",
        definition: "تتيح خدمة تاكسي الدراجة من NOKI حجز رحلة بدراجة نارية من تطبيق Noki Services، كخيار سريع للتنقل في برازافيل.",
        seoTitle: "تاكسي دراجة في برازافيل | الحجز عبر Noki Services",
        seoDescription: "احجز تاكسي دراجة في برازافيل عبر Noki Services: حجز داخل التطبيق، تتبع مباشر، دفع عند الاستلام.",
        benefits: ["بديل سريع للتاكسي بالسيارة للرحلات القصيرة.", "الحجز والتتبع من تطبيق Noki Services.", "الدفع عند الاستلام."],
        howTo: ["حمّل وثبّت تطبيق Noki Services.", "اختر تاكسي دراجة وحدد مسارك في برازافيل.", "أكد وتابع وصول السائق."],
        coverage: "الخدمة متاحة في برازافيل، جمهورية الكونغو.",
        professionalHref: "/chauffeurs/taxi",
        professionalLabel: "كن سائق تاكسي دراجة شريكًا",
        image: "/assets/hero/hero-taxi-mobilite.webp",
        faqs: [
          {
            q: "هل تاكسي الدراجة متاح في جميع أنحاء برازافيل؟",
            a: "تعتمد التوفر على السائقين الشركاء المتصلين وقت الطلب، ضمن نطاق الانطلاق في برازافيل.",
          },
        ],
      },
      food: {
        kicker: "توصيل الوجبات",
        title: "توصيل الوجبات في برازافيل",
        definition: "تتيح خدمة الوجبات من NOKI الطلب من مطاعم شريكة في برازافيل والحصول على التوصيل، مع تتبع مباشر للطلب في Noki Services.",
        seoTitle: "توصيل الوجبات في برازافيل | Noki Services",
        seoDescription: "اطلب من مطاعم شريكة في برازافيل عبر Noki Services: تتبع مباشر للطلب ودفع عند الاستلام.",
        benefits: ["الطلب من مطاعم شريكة مدرجة في التطبيق.", "تتبع مباشر للتحضير والتوصيل.", "الدفع عند الاستلام."],
        howTo: ["حمّل وثبّت تطبيق Noki Services.", "اختر مطعمًا شريكًا وحضّر طلبك.", "تابع التحضير ثم التوصيل إلى عنوانك."],
        coverage: "الخدمة متاحة في برازافيل، جمهورية الكونغو، وفق المطاعم الشريكة النشطة.",
        professionalHref: "/professionnel/restaurants",
        professionalLabel: "أضف مطعمك",
        image: "/assets/hero/hero-food-delivery.webp",
        faqs: [
          {
            q: "كيف أطلب وجبة في برازافيل عبر NOKI؟",
            a: "افتح Noki Services، اختر مطعمًا شريكًا قريبًا منك، حضّر طلبك وأكده. ثم تتابع التحضير والتوصيل في التطبيق.",
          },
        ],
      },
      courses: {
        kicker: "التسوق",
        title: "التسوق والسوبرماركت في برازافيل",
        definition: "تتيح خدمة التسوق من NOKI الطلب من سوبرماركت شريك في برازافيل والحصول على التوصيل عبر Noki Services.",
        seoTitle: "التسوق والسوبرماركت في برازافيل | Noki Services",
        seoDescription: "اطلب التسوق من سوبرماركت شريك في برازافيل عبر Noki Services: تتبع مباشر ودفع عند الاستلام.",
        benefits: ["الطلب من سوبرماركت شريك مدرج في التطبيق.", "تتبع مباشر للتوصيل.", "الدفع عند الاستلام."],
        howTo: ["حمّل وثبّت تطبيق Noki Services.", "اختر سوبرماركت شريكًا وحضّر قائمة التسوق.", "تابع التوصيل إلى عنوانك."],
        coverage: "الخدمة متاحة في برازافيل، جمهورية الكونغو، وفق السوبرماركت الشريك النشط.",
        professionalHref: "/professionnel/supermarches",
        professionalLabel: "أضف سوبرماركتك",
        image: "/assets/hero/hero-courses-supermarche.webp",
        faqs: [
          { q: "كيف أقوم بالتسوق في برازافيل عبر NOKI؟", a: "افتح Noki Services، اختر سوبرماركت شريكًا، حضّر طلبك وأكده. يتم تتبع التوصيل مباشرة في التطبيق." },
        ],
      },
      marketplace: {
        kicker: "السوق الإلكتروني",
        title: "السوق الإلكتروني في برازافيل",
        definition: "يجمع سوق NOKI بائعين شركاء في برازافيل؛ يطلب العملاء عبر Noki Services ويمكنهم الدفع عند الاستلام.",
        seoTitle: "سوق برازافيل الإلكتروني | Noki Services",
        seoDescription: "اكتشف سوق البائعين الشركاء في برازافيل عبر Noki Services: الطلب والدفع عند الاستلام.",
        benefits: ["الوصول إلى بائعين شركاء مدرجين في التطبيق.", "الدفع عند الاستلام متاح حسب البائع.", "تتبع الطلب داخل التطبيق."],
        howTo: ["حمّل وثبّت تطبيق Noki Services.", "تصفح السوق واختر بائعًا شريكًا.", "أكد طلبك وتابع التوصيل."],
        coverage: "الخدمة متاحة في برازافيل، جمهورية الكونغو، وفق البائعين الشركاء النشطين.",
        professionalHref: "/professionnel/vendeurs",
        professionalLabel: "بيع على سوق NOKI",
        image: "/assets/hero/hero-merchants-partners.webp",
        faqs: [{ q: "من يمكنه البيع على سوق NOKI؟", a: "البائعون الشركاء المسجلون عبر فضاء المحترفين في NOKI، بعد اعتماد طلبهم." }],
      },
      pharmacies: {
        kicker: "الصحة",
        title: "الصيدليات في برازافيل",
        definition: "تتيح خدمة الصيدليات من NOKI الطلب من صيدليات شريكة في برازافيل والحصول على التوصيل عبر Noki Services.",
        seoTitle: "صيدليات شريكة في برازافيل | Noki Services",
        seoDescription: "اطلب من صيدليات شريكة في برازافيل عبر Noki Services: تتبع مباشر للتوصيل ودفع عند الاستلام.",
        benefits: ["الوصول إلى صيدليات شريكة مدرجة في التطبيق.", "تتبع مباشر للتوصيل.", "الدفع عند الاستلام."],
        howTo: ["حمّل وثبّت تطبيق Noki Services.", "اختر صيدلية شريكة قريبة منك.", "أكد طلبك وتابع التوصيل."],
        coverage: "الخدمة متاحة في برازافيل، جمهورية الكونغو، وفق الصيدليات الشريكة النشطة.",
        professionalHref: "/professionnel/pharmacies",
        professionalLabel: "أضف صيدليتك",
        image: "/assets/hero/hero-merchants-partners.webp",
        faqs: [
          {
            q: "هل توصل NOKI الأدوية بوصفة طبية؟",
            a: "تعتمد طريقة معالجة الوصفات الطبية على كل صيدلية شريكة وتبقى خاضعة للتنظيم المعمول به؛ يُرجى التحقق من الصيدلية المختارة في التطبيق.",
          },
        ],
      },
      cargo: {
        kicker: "توصيل الطرود",
        title: "الشحن وتوصيل الطرود في برازافيل",
        definition: "تتيح خدمة الشحن من NOKI إرسال طرد في برازافيل عبر سائق أو عامل توصيل شريك، مع تتبع مباشر في Noki Services.",
        seoTitle: "توصيل الطرود والشحن في برازافيل | Noki Services",
        seoDescription: "أرسل طردًا في برازافيل عبر Noki Services: استلام من عامل توصيل شريك، تتبع مباشر، دفع عند الاستلام.",
        benefits: ["استلام الطرد من سائق أو عامل توصيل شريك.", "تتبع مباشر للرحلة حتى التسليم.", "الدفع عند الاستلام."],
        howTo: ["حمّل وثبّت تطبيق Noki Services.", "أدخل عنوان الاستلام والتسليم في برازافيل.", "تابع الرحلة حتى تسليم الطرد."],
        coverage: "الخدمة متاحة في برازافيل، جمهورية الكونغو.",
        professionalHref: "/chauffeurs/livreur",
        professionalLabel: "كن عامل توصيل شريكًا",
        image: "/assets/hero/hero-taxi-mobilite.webp",
        faqs: [
          {
            q: "ما حجم الطرود التي يمكن لـ NOKI توصيلها؟",
            a: "تعتمد السعة على وسيلة نقل عامل التوصيل الشريك المعيّن؛ تُعرض الحدود الدقيقة في التطبيق وقت الطلب.",
          },
        ],
      },
    },
  },
};
