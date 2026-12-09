import type { Metadata } from "next";

import { LegalShell } from "@/components/legal/LegalShell";
import { LegalSectionView, Pending, type LegalSection } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  title: "Conditions partenaires professionnels | NOKI SERVICES",
  description: "Conditions des marchands partenaires NOKI SERVICES : admission, obligations, commission et données.",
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
        text: "Les restaurants, supermarchés, pharmacies et boutiques partenaires sont des professionnels liés à NOKI SERVICES par contrat écrit ; ils restent responsables de leurs produits et de leur conduite, tandis que NOKI SERVICES reste l'interlocuteur unique du client. Ces contrats relèvent de l'Acte uniforme OHADA relatif au droit commercial général.",
      },
    ],
  },
  {
    id: "admission",
    number: "8.1",
    heading: "Conditions d'admission",
    blocks: [
      {
        type: "bullets",
        items: [
          "Extrait RCCM, NIU, carte professionnelle de commerçant (Décret n° 2008-446).",
          "Code d'activité conforme à la nomenclature (par ex. 55.2 restaurants, 52.1 / 52.2 commerce de détail).",
          "Autorisations sanitaires ; agrément spécifique pour les officines pharmaceutiques.",
        ],
      },
    ],
  },
  {
    id: "obligations",
    number: "8.1",
    heading: "Obligations du marchand",
    blocks: [
      {
        type: "bullets",
        items: [
          "Fournir des descriptions, prix TTC en FCFA, photos et mentions d'étiquetage exacts (art. 10 et 11 de la Loi n° 36-2024).",
          "Respecter les normes d'hygiène et de conservation, ne jamais vendre de produits périmés, avariés ou recongelés (art. 39, 40 et 57).",
          "Tenir à jour la disponibilité et les horaires.",
          "Préparer la commande dans le délai annoncé, dans un emballage scellé et adapté au transport.",
          "Signaler les allergènes principaux pour les repas.",
          "Émettre ou permettre l'émission de la facture conforme à l'article 15.",
          "Respecter les prix des produits soumis à un régime d'exception.",
        ],
      },
    ],
  },
  {
    id: "commission",
    number: "Commercial",
    heading: "Commission, paiement et données",
    blocks: [
      {
        type: "keyvalues",
        items: [
          { label: "Commission", value: <Pending>x % HT sur le montant des ventes</Pending> },
          { label: "Frais de service", value: <Pending>x FCFA</Pending> },
          { label: "Reversement", value: <Pending>Hebdomadaire, par virement / Mobile Money</Pending> },
          { label: "Déréférencement", value: <Pending>7 jours après mise en demeure sans effet</Pending> },
        ],
      },
      {
        type: "p",
        text: "Les remboursements clients dus à une faute du marchand (article manquant, erreur, produit impropre) sont déduits du reversement, sur justificatif. Un relevé détaillé accompagne chaque reversement.",
      },
      {
        type: "p",
        text: "Le marchand n'utilise les données des clients que pour préparer la commande ; toute réutilisation commerciale est interdite (Loi n° 29-2019). Il agit en sous-traitant de NOKI SERVICES pour ces données. Un déréférencement immédiat est possible en cas de risque sanitaire ou de fraude.",
      },
    ],
  },
];

export default function PartenairesPage() {
  return (
    <LegalShell
      kicker="Centre légal · Partenaires"
      title="Conditions partenaires professionnels"
      intro="Admission, obligations, commission et usage des données pour les marchands partenaires (restaurants, supermarchés, pharmacies, boutiques)."
      version="0.1 (travail)"
      lastUpdated="9 décembre 2026"
    >
      {SECTIONS.map((section) => (
        <LegalSectionView section={section} key={section.id} />
      ))}
    </LegalShell>
  );
}
