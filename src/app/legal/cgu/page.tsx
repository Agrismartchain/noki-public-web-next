import type { Metadata } from "next";

import { LegalShell } from "@/components/legal/LegalShell";
import { LegalSectionView, Pending, type LegalSection } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  title: "Conditions générales d'utilisation | NOKI SERVICES",
  description:
    "CGU de la plateforme NOKI SERVICES (application et site) : compte, obligations, produits réglementés, suspension et droit applicable.",
  robots: { index: false, follow: true },
};

const SECTIONS: LegalSection[] = [
  {
    id: "objet",
    number: "Art. 1–2",
    heading: "Objet et acceptation",
    blocks: [
      {
        type: "p",
        text: (
          <>
            Les présentes conditions générales d&apos;utilisation (CGU) régissent l&apos;accès et l&apos;utilisation
            de l&apos;application et du site NOKI SERVICES (la « Plateforme »), édités par{" "}
            <Pending>la société</Pending>, par toute personne qui s&apos;y inscrit (l&apos;« Utilisateur »). Elles
            sont rédigées en français, conformément à l&apos;article 48 de la Loi n° 36-2024.
          </>
        ),
      },
      {
        type: "p",
        text: "L'inscription vaut acceptation des CGU par une case à cocher non pré-cochée. La version applicable est celle en vigueur au jour de l'utilisation ; elle est datée et archivée.",
      },
    ],
  },
  {
    id: "services",
    number: "Art. 3",
    heading: "Description des services",
    intro: "La Plateforme permet de :",
    blocks: [
      {
        type: "bullets",
        items: [
          "Commander des repas auprès de restaurants partenaires (Noki Food) ;",
          "Faire ses courses en supermarché avec livraison à domicile (Noki Drive) ;",
          "Faire livrer des colis et courses générales (Noki Express) ;",
          "Payer par MTN Mobile Money (MoMo) ou Airtel Money.",
        ],
      },
      {
        type: "p",
        text: "NOKI SERVICES agit selon les cas comme vendeur (produits vendus en son nom) ou comme intermédiaire (produits vendus par un marchand partenaire). Le rôle est indiqué sur la fiche produit et sur la facture.",
      },
    ],
  },
  {
    id: "compte",
    number: "Art. 4",
    heading: "Création de compte",
    blocks: [
      {
        type: "bullets",
        items: [
          "L'Utilisateur doit être âgé d'au moins 18 ans ou disposer de l'autorisation de son représentant légal.",
          "Il fournit des informations exactes : nom, numéro de téléphone, adresse de livraison, e-mail facultatif.",
          "Le compte est personnel ; l'Utilisateur protège son mot de passe ou code OTP et signale sans délai toute utilisation frauduleuse.",
          "Un seul compte par personne, sauf compte professionnel distinct.",
        ],
      },
    ],
  },
  {
    id: "obligations",
    number: "Art. 5–6",
    heading: "Obligations de l'utilisateur et produits réglementés",
    blocks: [
      {
        type: "p",
        text: "L'Utilisateur s'engage à ne pas : passer de fausses commandes ; utiliser un moyen de paiement qui ne lui appartient pas ; harceler ou menacer un livreur, un marchand ou le service client ; commander des produits interdits ou réglementés en contournant les contrôles (alcool aux mineurs, médicaments sur ordonnance) ; tenter d'accéder frauduleusement aux systèmes. Ces actes peuvent constituer des infractions au sens de la Loi n° 27-2020 portant lutte contre la cybercriminalité.",
      },
      {
        type: "p",
        text: "La vente d'alcool est réservée aux majeurs ; le livreur peut demander une pièce d'identité et refuser la remise. Les produits pharmaceutiques ne sont vendus que par des officines partenaires agréées, dans le respect de leur réglementation propre (art. 5 et 41 de la Loi n° 36-2024).",
      },
    ],
  },
  {
    id: "suspension",
    number: "Art. 7–8",
    heading: "Suspension, résiliation et disponibilité",
    blocks: [
      {
        type: "p",
        text: "NOKI SERVICES peut suspendre un compte après notification motivée en cas de fraude, d'impayé ou de violation des CGU ; en cas de danger immédiat, la suspension est immédiate et motivée a posteriori. L'Utilisateur peut fermer son compte à tout moment depuis l'application ; les commandes en cours restent dues.",
      },
      {
        type: "p",
        text: "NOKI SERVICES s'efforce d'assurer l'accès 24h/24 mais n'est pas tenue d'un résultat ; des interruptions pour maintenance ou dues à un cas de force majeure (coupure réseau, intempéries, troubles) peuvent survenir. Les zones et horaires de livraison sont affichés dans l'application.",
      },
    ],
  },
  {
    id: "propriete",
    number: "Art. 9–10",
    heading: "Propriété intellectuelle et avis",
    blocks: [
      {
        type: "p",
        text: "La marque NOKI SERVICES, les logos, l'interface et les contenus sont protégés (Accord de Bangui révisé — OAPI). Toute reproduction sans autorisation est interdite. Les photos et descriptions fournies par les marchands restent sous leur responsabilité.",
      },
      {
        type: "p",
        text: "Les avis publiés doivent être sincères et porter sur une commande réelle. NOKI SERVICES peut retirer un avis injurieux, diffamatoire ou sans lien avec la commande, sans modifier la note d'un avis authentique.",
      },
    ],
  },
  {
    id: "responsabilite",
    number: "Art. 11–13",
    heading: "Responsabilité, modification et droit applicable",
    blocks: [
      {
        type: "p",
        text: "NOKI SERVICES répond de la bonne exécution des services qu'elle fournit. Aucune clause ne peut écarter ou limiter les droits que la Loi n° 36-2024 reconnaît au consommateur : une telle clause est réputée non écrite (art. 6).",
      },
      {
        type: "p",
        text: (
          <>
            Toute modification est notifiée dans l&apos;application au moins <Pending>15</Pending> jours avant son
            entrée en vigueur. L&apos;Utilisateur qui la refuse peut fermer son compte sans frais. Les CGU sont
            soumises au droit de la République du Congo.
          </>
        ),
      },
    ],
  },
];

export default function CguPage() {
  return (
    <LegalShell
      kicker="Centre légal · CGU"
      title="Conditions générales d'utilisation"
      intro="Les règles d'accès et d'utilisation de l'application et du site NOKI SERVICES."
      version="0.1 (travail)"
      lastUpdated="9 décembre 2026"
    >
      {SECTIONS.map((section) => (
        <LegalSectionView section={section} key={section.id} />
      ))}
    </LegalShell>
  );
}
