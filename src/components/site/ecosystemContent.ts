// Content for /ecosysteme: explains how consumers, drivers/couriers,
// restaurants, supermarkets, pharmacies, marketplace sellers, COD/e-commerce
// merchants, advertising partners, customer assistance and NOKI Academy fit
// together. Describes the commercial relationships only -- no architecture,
// no infrastructure, no internal process detail.
import type { Language } from "./content";

export type EcosystemNode = {
  title: string;
  body: string;
  href?: string;
  linkLabel?: string;
};

type EcosystemCopy = {
  kicker: string;
  title: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  consumer: EcosystemNode;
  drivers: EcosystemNode;
  restaurants: EcosystemNode;
  supermarkets: EcosystemNode;
  pharmacies: EcosystemNode;
  marketplace: EcosystemNode;
  codMerchants: EcosystemNode;
  advertising: EcosystemNode;
  assistance: EcosystemNode;
  academy: EcosystemNode;
  closing: string;
};

export const ECOSYSTEM_COPY: Record<Language, EcosystemCopy> = {
  fr: {
    kicker: "L'écosystème NOKI",
    title: "Comment fonctionne l'écosystème NOKI SERVICES",
    intro:
      "NOKI SERVICES relie à Brazzaville des consommateurs, des chauffeurs et livreurs, des commerçants et des partenaires professionnels autour de deux applications : Noki Services, pour commander, et Noki Driver, pour conduire ou livrer.",
    seoTitle: "L'écosystème NOKI SERVICES à Brazzaville | NOKI",
    seoDescription:
      "Comment NOKI SERVICES relie consommateurs, chauffeurs, livreurs, restaurants, supermarchés, pharmacies, vendeurs et commerçants COD autour de la Super App à Brazzaville.",
    consumer: {
      title: "Consommateurs",
      body: "Téléchargent Noki Services, créent un compte et commandent directement dans l'application : taxi, taxi moto, repas, courses, marketplace, pharmacie ou envoi de colis.",
      href: "/telecharger",
      linkLabel: "Télécharger Noki Services",
    },
    drivers: {
      title: "Chauffeurs et livreurs",
      body: "Téléchargent Noki Driver, déposent leur candidature puis reçoivent des courses taxi, taxi moto ou des livraisons de colis une fois validés.",
      href: "/chauffeurs",
      linkLabel: "Devenir chauffeur ou livreur",
    },
    restaurants: {
      title: "Restaurants",
      body: "Se réfèrencent via l'espace professionnel pour recevoir des commandes de repas passées depuis Noki Services, livrées par un partenaire NOKI.",
      href: "/professionnel/restaurants",
      linkLabel: "Référencer votre restaurant",
    },
    supermarkets: {
      title: "Supermarchés",
      body: "Se référencent pour vendre leurs produits de courses aux consommateurs, avec livraison assurée par un partenaire NOKI.",
      href: "/professionnel/supermarches",
      linkLabel: "Référencer votre supermarché",
    },
    pharmacies: {
      title: "Pharmacies",
      body: "Se référencent pour rendre leurs produits accessibles depuis Noki Services, avec livraison par un partenaire NOKI.",
      href: "/professionnel/pharmacies",
      linkLabel: "Référencer votre pharmacie",
    },
    marketplace: {
      title: "Vendeurs marketplace",
      body: "S'inscrivent comme vendeurs partenaires pour proposer leurs produits aux consommateurs sur la marketplace NOKI.",
      href: "/professionnel/vendeurs",
      linkLabel: "Vendre sur la marketplace",
    },
    codMerchants: {
      title: "Commerçants e-commerce et COD",
      body: "Utilisent la plateforme professionnelle NOKI pour centraliser commandes, livraison et encaissement à la livraison (COD) pour leur activité e-commerce existante.",
      href: "/professionnel/cod",
      linkLabel: "Découvrir la plateforme COD",
    },
    advertising: {
      title: "NOKI Ads",
      body: "Les partenaires professionnels référencés peuvent mettre en avant leurs produits ou leur commerce auprès des consommateurs de l'application Noki Services.",
      href: "/professionnel/ads",
      linkLabel: "Découvrir NOKI Ads",
    },
    assistance: {
      title: "Assistance client",
      body: "Consommateurs, chauffeurs, livreurs et partenaires professionnels peuvent joindre NOKI via la page Contact pour toute question sur une commande, une candidature ou un partenariat.",
      href: "/contact",
      linkLabel: "Contacter NOKI",
    },
    academy: {
      title: "NOKI Academy",
      body: "Accompagne les chauffeurs, livreurs et commerçants partenaires dans la prise en main des outils et des bonnes pratiques NOKI.",
      href: "/professionnel/academy",
      linkLabel: "Découvrir NOKI Academy",
    },
    closing:
      "Chaque acteur de l'écosystème a son propre point d'entrée : l'application Noki Services pour commander, Noki Driver pour conduire ou livrer, et l'espace professionnel pour les restaurants, supermarchés, pharmacies, vendeurs et commerçants.",
  },
  en: {
    kicker: "The NOKI ecosystem",
    title: "How the NOKI SERVICES ecosystem works",
    intro:
      "NOKI SERVICES connects consumers, drivers and couriers, merchants and business partners in Brazzaville around two apps: Noki Services, to order, and Noki Driver, to drive or deliver.",
    seoTitle: "The NOKI SERVICES ecosystem in Brazzaville | NOKI",
    seoDescription:
      "How NOKI SERVICES connects consumers, drivers, couriers, restaurants, supermarkets, pharmacies, sellers and COD merchants around the Super App in Brazzaville.",
    consumer: {
      title: "Consumers",
      body: "Download Noki Services, create an account and order directly in the app: taxi, taxi moto, food, groceries, marketplace, pharmacy or a parcel.",
      href: "/telecharger",
      linkLabel: "Download Noki Services",
    },
    drivers: {
      title: "Drivers and couriers",
      body: "Download Noki Driver, apply, and once approved receive taxi, taxi moto rides or parcel deliveries.",
      href: "/chauffeurs",
      linkLabel: "Become a driver or courier",
    },
    restaurants: {
      title: "Restaurants",
      body: "List with NOKI's professional space to receive food orders placed from Noki Services, delivered by a NOKI partner.",
      href: "/professionnel/restaurants",
      linkLabel: "List your restaurant",
    },
    supermarkets: {
      title: "Supermarkets",
      body: "List to sell groceries to consumers, with delivery handled by a NOKI partner.",
      href: "/professionnel/supermarches",
      linkLabel: "List your supermarket",
    },
    pharmacies: {
      title: "Pharmacies",
      body: "List to make their products reachable from Noki Services, with delivery by a NOKI partner.",
      href: "/professionnel/pharmacies",
      linkLabel: "List your pharmacy",
    },
    marketplace: {
      title: "Marketplace sellers",
      body: "Register as partner sellers to offer their products to consumers on the NOKI marketplace.",
      href: "/professionnel/vendeurs",
      linkLabel: "Sell on the marketplace",
    },
    codMerchants: {
      title: "E-commerce and COD merchants",
      body: "Use the NOKI professional platform to centralize orders, delivery and cash-on-delivery collection for their existing e-commerce business.",
      href: "/professionnel/cod",
      linkLabel: "Discover the COD platform",
    },
    advertising: {
      title: "NOKI Ads",
      body: "Listed business partners can promote their products or business to consumers of the Noki Services app.",
      href: "/professionnel/ads",
      linkLabel: "Discover NOKI Ads",
    },
    assistance: {
      title: "Customer assistance",
      body: "Consumers, drivers, couriers and business partners can reach NOKI through the Contact page for any question about an order, an application or a partnership.",
      href: "/contact",
      linkLabel: "Contact NOKI",
    },
    academy: {
      title: "NOKI Academy",
      body: "Supports partner drivers, couriers and merchants in getting started with NOKI's tools and best practices.",
      href: "/professionnel/academy",
      linkLabel: "Discover NOKI Academy",
    },
    closing:
      "Every participant in the ecosystem has its own entry point: the Noki Services app to order, Noki Driver to drive or deliver, and the professional space for restaurants, supermarkets, pharmacies, sellers and merchants.",
  },
  ar: {
    kicker: "منظومة NOKI",
    title: "كيف تعمل منظومة NOKI SERVICES",
    intro:
      "تربط NOKI SERVICES في برازافيل المستهلكين والسائقين وعمال التوصيل والتجار والشركاء المحترفين حول تطبيقين: Noki Services للطلب، وNoki Driver للقيادة أو التوصيل.",
    seoTitle: "منظومة NOKI SERVICES في برازافيل | NOKI",
    seoDescription: "كيف تربط NOKI SERVICES المستهلكين والسائقين وعمال التوصيل والمطاعم والسوبرماركت والصيدليات والبائعين والتجار حول التطبيق الشامل في برازافيل.",
    consumer: {
      title: "المستهلكون",
      body: "يحمّلون Noki Services، ينشؤون حسابًا ويطلبون مباشرة من التطبيق: تاكسي، تاكسي دراجة، وجبات، تسوق، سوق إلكتروني، صيدلية أو طرد.",
      href: "/telecharger",
      linkLabel: "تحميل Noki Services",
    },
    drivers: {
      title: "السائقون وعمال التوصيل",
      body: "يحمّلون Noki Driver، يقدمون طلبهم، وبعد الاعتماد يستقبلون رحلات تاكسي أو تاكسي دراجة أو طرود للتوصيل.",
      href: "/chauffeurs",
      linkLabel: "كن سائقًا أو عامل توصيل",
    },
    restaurants: {
      title: "المطاعم",
      body: "تسجّل عبر فضاء المحترفين لاستقبال طلبات الوجبات المرسلة من Noki Services، والتي يوصّلها شريك NOKI.",
      href: "/professionnel/restaurants",
      linkLabel: "أضف مطعمك",
    },
    supermarkets: {
      title: "السوبرماركت",
      body: "تسجّل لبيع منتجاتها للمستهلكين، مع توصيل يتولاه شريك NOKI.",
      href: "/professionnel/supermarches",
      linkLabel: "أضف سوبرماركتك",
    },
    pharmacies: {
      title: "الصيدليات",
      body: "تسجّل لجعل منتجاتها متاحة عبر Noki Services، مع توصيل يتولاه شريك NOKI.",
      href: "/professionnel/pharmacies",
      linkLabel: "أضف صيدليتك",
    },
    marketplace: {
      title: "بائعو السوق الإلكتروني",
      body: "يسجلون كبائعين شركاء لعرض منتجاتهم على المستهلكين في سوق NOKI.",
      href: "/professionnel/vendeurs",
      linkLabel: "البيع على السوق",
    },
    codMerchants: {
      title: "تجار التجارة الإلكترونية والدفع عند الاستلام",
      body: "يستخدمون منصة NOKI المحترفة لتجميع الطلبات والتوصيل وتحصيل الدفع عند الاستلام لنشاطهم التجاري الإلكتروني القائم.",
      href: "/professionnel/cod",
      linkLabel: "اكتشف منصة الدفع عند الاستلام",
    },
    advertising: {
      title: "NOKI Ads",
      body: "يمكن للشركاء المحترفين المسجلين الترويج لمنتجاتهم أو نشاطهم التجاري لدى مستخدمي تطبيق Noki Services.",
      href: "/professionnel/ads",
      linkLabel: "اكتشف NOKI Ads",
    },
    assistance: {
      title: "خدمة العملاء",
      body: "يمكن للمستهلكين والسائقين وعمال التوصيل والشركاء المحترفين التواصل مع NOKI عبر صفحة التواصل لأي سؤال عن طلب أو ترشح أو شراكة.",
      href: "/contact",
      linkLabel: "تواصل مع NOKI",
    },
    academy: {
      title: "NOKI Academy",
      body: "تدعم السائقين وعمال التوصيل والتجار الشركاء في التعرف على أدوات وممارسات NOKI.",
      href: "/professionnel/academy",
      linkLabel: "اكتشف NOKI Academy",
    },
    closing:
      "كل فاعل في المنظومة له نقطة دخول خاصة به: تطبيق Noki Services للطلب، Noki Driver للقيادة أو التوصيل، وفضاء المحترفين للمطاعم والسوبرماركت والصيدليات والبائعين والتجار.",
  },
};
