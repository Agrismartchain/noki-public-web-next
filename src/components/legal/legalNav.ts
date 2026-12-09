export type LegalNavItem = {
  key: string;
  href: string;
  label: string;
  shortLabel: string;
  description: string;
};

// Single source of truth for the legal center's own navigation, so the hub
// grid, the shell's top/footer nav and inter-policy "see also" links can
// never silently drift out of sync with each other.
export const LEGAL_NAV: LegalNavItem[] = [
  {
    key: "cgu",
    href: "/legal/cgu",
    label: "Conditions générales d'utilisation",
    shortLabel: "CGU",
    description: "Compte, obligations, produits réglementés, suspension.",
  },
  {
    key: "cgv",
    href: "/legal/cgv",
    label: "Conditions générales de vente",
    shortLabel: "CGV",
    description: "Commande, prix en FCFA, paiement, livraison, garanties.",
  },
  {
    key: "retours",
    href: "/legal/retours",
    label: "Retours, échanges et remboursements",
    shortLabel: "Retours",
    description: "Rétractation, échanges, produits manquants ou abîmés.",
  },
  {
    key: "confidentialite",
    href: "/legal/confidentialite",
    label: "Politique de confidentialité",
    shortLabel: "Confidentialité",
    description: "Données collectées, durées, destinataires, vos droits.",
  },
  {
    key: "cookies",
    href: "/legal/cookies",
    label: "Cookies et traceurs",
    shortLabel: "Cookies",
    description: "Ce qui s'active sans accord, et ce que vous choisissez.",
  },
  {
    key: "partenaires",
    href: "/legal/partenaires",
    label: "Conditions partenaires professionnels",
    shortLabel: "Partenaires",
    description: "Marchands (restaurants, supermarchés, pharmacies, boutiques).",
  },
  {
    key: "chauffeurs",
    href: "/legal/chauffeurs",
    label: "Conditions chauffeurs et livreurs",
    shortLabel: "Chauffeurs & livreurs",
    description: "Statut, obligations, sécurité et données.",
  },
  {
    key: "reclamations",
    href: "/legal/reclamations",
    label: "Réclamations et règlement des litiges",
    shortLabel: "Réclamations",
    description: "Procédure, délais de réponse, recours externes.",
  },
  {
    key: "mentions-legales",
    href: "/legal/mentions-legales",
    label: "Mentions légales",
    shortLabel: "Mentions légales",
    description: "Éditeur, hébergeur, identification de la société.",
  },
];
