import type { Metadata } from "next";

import { LegalShell } from "@/components/legal/LegalShell";
import { LegalSectionView, Pending, type LegalSection } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  title: "Retours, échanges et remboursements | NOKI SERVICES",
  description:
    "Politique de retours NOKI SERVICES : rétractation 14 jours, délais de signalement, échanges et remboursements sans frais.",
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
        text: "Le client dispose de 14 jours ouvrables à compter de la date de livraison pour se rétracter sur un produit non périssable. Tout produit manquant, abîmé ou erroné doit être signalé sous 24 h (48 h pour un produit périmé) : passé ce délai, la réclamation n'est plus recevable, sauf défaut caché. Les remboursements par MTN MoMo ou Airtel Money sont sans frais NOKI SERVICES.",
      },
    ],
  },
  {
    id: "obligations-livraison",
    number: "5.1",
    heading: "Obligations du client à la livraison",
    blocks: [
      {
        type: "bullets",
        items: [
          "Le client s'assure d'être présent à l'adresse indiquée pour recevoir son colis.",
          "Il identifie son colis devant le livreur (nombre de sacs, scellés, état) et signale toute anomalie dans les meilleurs délais, dans l'application, avec photo.",
          "Colis non remis du fait de l'absence du client : conservé en agence NOKI, retirable moyennant 500 FCFA. Les produits périssables non livrés par la faute du client ne sont pas remboursés ; les frais de livraison restent dus.",
        ],
      },
    ],
  },
  {
    id: "delais",
    number: "5.2",
    heading: "Délais de signalement",
    blocks: [
      {
        type: "table",
        headers: ["Situation", "Délai"],
        rows: [
          ["Produit manquant, abîmé ou erroné", "24 heures"],
          ["Produit périmé", "48 heures"],
          ["Défaut caché (non visible à la livraison)", "Garantie légale — pas de délai réduit"],
        ],
      },
      {
        type: "p",
        text: "Passé ces délais, la réclamation n'est plus recevable. Seul le défaut caché, qu'un examen normal à la livraison ne permettait pas de voir, reste couvert par la garantie légale de la Loi n° 36-2024, à laquelle aucune clause ne peut déroger (art. 6).",
      },
    ],
  },
  {
    id: "retractation",
    number: "5.3",
    heading: "Droit de rétractation (art. 27 à 29)",
    blocks: [
      {
        type: "bullets",
        items: [
          "Délai : 14 jours ouvrables à compter de la date de livraison du bien ; pour un service, à compter de la conclusion du contrat.",
          "Exercice : bouton « Retourner un article », formulaire de rétractation ou tout écrit, avant l'expiration du délai.",
          "Renvoi : dans les 7 jours suivant la décision, par dépôt en agence NOKI ou collecte par un livreur ; la collecte est à la charge du client (art. 28).",
          "Produit ouvert et utilisé : une retenue forfaitaire de 5 000 FCFA est déduite du remboursement pour couvrir l'emballage et la perte de valeur. Cette retenue ne s'applique jamais à un produit défectueux, erroné ou non conforme.",
        ],
      },
      {
        type: "p",
        text: "Exclusions (art. 29) : la rétractation ne s'applique pas aux repas préparés (Noki Food) ni aux produits frais, réfrigérés, surgelés ou qui se périment rapidement ; aux médicaments et produits de santé une fois livrés ; aux produits d'hygiène, cosmétiques ou alimentaires scellés et descellés après livraison ; aux produits confectionnés selon les spécifications du client ; aux logiciels et cartes de recharge descellés ou activés ; aux services de livraison (Noki Express) pleinement exécutés avec l'accord du client.",
      },
    ],
  },
  {
    id: "echanges",
    number: "5.4–5.5",
    heading: "Échanges et produits en promotion",
    blocks: [
      {
        type: "p",
        text: "L'échange est proposé pour un article erroné, endommagé, ou de taille ou variante inadaptée (produit non alimentaire non utilisé). La livraison de l'article de remplacement est payante, au tarif en vigueur, sauf lorsque l'erreur vient de NOKI SERVICES ou du commerçant.",
      },
      {
        type: "p",
        text: "Le mode de remboursement d'un article acheté en promotion (remboursement, avoir, échange) est convenu avec le commerçant et indiqué sur la fiche produit avant l'achat. En cas de produit défectueux, erroné ou manquant, la garantie légale s'applique comme pour tout autre article.",
      },
    ],
  },
  {
    id: "food-sante",
    number: "5.6–5.7",
    heading: "Restauration et produits de santé",
    blocks: [
      {
        type: "cards",
        items: [
          {
            title: "Repas (Noki Food)",
            body: "Le restaurateur partenaire est seul responsable de la préparation, de la qualité, de l'hygiène, de la composition (allergènes) et de l'emballage. NOKI SERVICES répond uniquement du transport du sac scellé dans les délais annoncés ; toute réclamation lui reste adressée et elle assure le suivi avec le restaurateur.",
          },
          {
            title: "Produits de santé",
            body: "Vendus et délivrés par des pharmacies partenaires agréées, seules responsables de la délivrance, du conseil et de la réglementation pharmaceutique. NOKI SERVICES intervient uniquement comme prestataire de livraison ; en cas d'automédication, le client est seul responsable de l'usage du produit.",
          },
        ],
      },
    ],
  },
  {
    id: "remboursements",
    number: "5.8–5.9",
    heading: "Remboursements et abus",
    blocks: [
      {
        type: "bullets",
        items: [
          "Sans frais NOKI SERVICES sur un remboursement.",
          "Montant proportionnel au montant réellement prélevé par l'opérateur Mobile Money ; les frais de retrait facturés au paiement ne sont pas remboursés.",
          "Retenue possible : 5 000 FCFA pour un produit ouvert et utilisé.",
          "Aucun remboursement sous forme d'avoir sans l'accord exprès du client, sauf produits en promotion.",
        ],
      },
      {
        type: "p",
        text: (
          <>
            NOKI SERVICES peut refuser une demande manifestement frauduleuse (réclamations répétées sans preuve,
            photos réutilisées) après examen individuel. Le refus est motivé par écrit et peut être contesté selon
            la page <Pending>Réclamations et règlement des litiges</Pending>.
          </>
        ),
      },
    ],
  },
];

export default function RetoursPage() {
  return (
    <LegalShell
      kicker="Centre légal · Retours"
      title="Retours, échanges et remboursements"
      intro="14 jours pour changer d'avis, des délais clairs pour signaler un problème, et des remboursements sans frais NOKI."
      version="0.1 (travail)"
      lastUpdated="9 décembre 2026"
    >
      {SECTIONS.map((section) => (
        <LegalSectionView section={section} key={section.id} />
      ))}
    </LegalShell>
  );
}
