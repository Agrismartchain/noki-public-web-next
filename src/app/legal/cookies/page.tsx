import type { Metadata } from "next";

import { LegalShell } from "@/components/legal/LegalShell";
import { LegalSectionView, type LegalSection } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  title: "Cookies et traceurs | NOKI SERVICES",
  description: "Ce qui s'active sans accord sur NOKI SERVICES, et ce que vous choisissez : tout accepter, tout refuser, personnaliser.",
  robots: { index: false, follow: true },
};

const SECTIONS: LegalSection[] = [
  {
    id: "principe",
    number: "Résumé",
    heading: "Principe général",
    blocks: [
      {
        type: "p",
        text: "Seuls les traceurs indispensables au fonctionnement s'activent sans accord ; les traceurs de mesure d'audience non essentielle et de publicité exigent un consentement préalable, retirable à tout moment. Cette règle découle des principes de licéité et de consentement de la Loi n° 29-2019.",
      },
    ],
  },
  {
    id: "consentement",
    number: "Consentement",
    heading: "Recueil du consentement",
    blocks: [
      {
        type: "p",
        text: "Bandeau ou écran au premier lancement avec trois choix de même visibilité : « Tout accepter », « Tout refuser », « Personnaliser ». Le refus n'empêche pas de commander. Les choix sont modifiables à tout moment dans Profil > Confidentialité > Cookies, et depuis le pied de page du site.",
      },
      {
        type: "cards",
        items: [
          { title: "Tout accepter", body: "Active les traceurs essentiels, de mesure d'audience et, le cas échéant, publicitaires." },
          { title: "Tout refuser", body: "Seuls les traceurs indispensables au fonctionnement restent actifs." },
          { title: "Personnaliser", body: "Choix catégorie par catégorie, modifiable à tout moment depuis le pied de page." },
        ],
      },
    ],
  },
  {
    id: "notifications",
    number: "Notifications",
    heading: "Notifications push",
    blocks: [
      {
        type: "p",
        text: "Activées uniquement après acceptation dans le système (iOS / Android) ; les notifications promotionnelles peuvent être désactivées séparément des notifications de suivi de commande.",
      },
    ],
  },
];

export default function CookiesPage() {
  return (
    <LegalShell
      kicker="Centre légal · Cookies"
      title="Cookies et traceurs"
      intro="Ce qui s'active sans accord, et ce que vous choisissez à tout moment."
      version="0.1 (travail)"
      lastUpdated="9 décembre 2026"
    >
      {SECTIONS.map((section) => (
        <LegalSectionView section={section} key={section.id} />
      ))}
    </LegalShell>
  );
}
