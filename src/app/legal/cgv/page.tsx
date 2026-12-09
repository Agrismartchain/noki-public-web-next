import type { Metadata } from "next";

import { LegalShell } from "@/components/legal/LegalShell";
import { LegalSectionView, Pending, type LegalSection } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  title: "Conditions générales de vente | NOKI SERVICES",
  description:
    "CGV NOKI SERVICES : prix en FCFA, commande, paiement MTN MoMo et Airtel Money, livraison, garanties et force majeure.",
  robots: { index: false, follow: true },
};

const SECTIONS: LegalSection[] = [
  {
    id: "champ",
    number: "Art. 1–2",
    heading: "Champ d'application et information produit",
    blocks: [
      {
        type: "p",
        text: "Les présentes CGV s'appliquent à toute commande passée sur la Plateforme par un consommateur au sens de l'article 2 de la Loi n° 36-2024. Les ventes entre professionnels relèvent de conditions particulières et de l'Acte uniforme OHADA relatif au droit commercial général.",
      },
      {
        type: "p",
        text: "Chaque fiche produit indique, avant la commande, les caractéristiques essentielles (art. 11), la dénomination, la quantité ou le poids, le prix TTC, le vendeur (NOKI SERVICES ou marchand partenaire) et, pour les produits alimentaires préemballés, les mentions d'étiquetage de l'article 10 (composition, origine, date limite de consommation, allergènes). Les photos sont indicatives ; en cas d'écart, la description prévaut.",
      },
    ],
  },
  {
    id: "offre",
    number: "Art. 3",
    heading: "Contenu de l'offre",
    intro: "Conformément à l'article 24, l'offre précise à peine de nullité :",
    blocks: [
      {
        type: "bullets",
        items: [
          "Caractéristiques et prix du produit ou du service ;",
          "Durée de validité de l'offre ;",
          "Modalités de paiement et délai de livraison ;",
          "Service client et procédure de réclamation ;",
          "Conditions de rétractation et d'exécution du contrat.",
        ],
      },
    ],
  },
  {
    id: "prix",
    number: "Art. 4",
    heading: "Prix",
    blocks: [
      {
        type: "bullets",
        items: [
          "Les prix sont affichés en francs CFA (XAF), toutes taxes comprises (art. 7).",
          "Le récapitulatif distingue : prix des articles, frais de livraison, frais de service éventuels, pourboire facultatif, remises.",
          "Les prix des produits de première nécessité soumis à un régime d'exception respectent les prix fixés par le Gouvernement (art. 9).",
          "Les promotions indiquent l'ancien prix barré, le nouveau prix, le taux de remise et la durée ; la réduction doit être réelle par rapport au prix moyen des trois mois précédents (art. 33).",
          "Un produit en promotion doit être réellement disponible ; à défaut, la mention « jusqu'à épuisement du stock » est obligatoire (art. 34).",
        ],
      },
    ],
  },
  {
    id: "commande",
    number: "Art. 5",
    heading: "Processus de commande (double validation)",
    blocks: [
      {
        type: "steps",
        items: [
          { title: "Sélection", body: "Choix des articles dans l'application." },
          { title: "Récapitulatif", body: "Possibilité de corriger les erreurs avant de continuer." },
          { title: "Livraison", body: "Choix de l'adresse et du créneau." },
          { title: "Paiement", body: "Choix du moyen de paiement." },
          { title: "Acceptation", body: "Acceptation expresse des CGV." },
          { title: "Validation", body: "Confirmation écrite envoyée par notification, SMS ou e-mail (art. 25)." },
        ],
      },
      {
        type: "p",
        text: "Le contrat est conclu à l'adresse du consommateur dès réception de son acceptation (art. 26).",
      },
    ],
  },
  {
    id: "indisponibilite",
    number: "Art. 6",
    heading: "Indisponibilité et produits de remplacement (Noki Drive)",
    blocks: [
      {
        type: "p",
        text: (
          <>
            Si un article est indisponible, NOKI SERVICES propose un produit équivalent ; l&apos;Utilisateur choisit
            à la commande entre « Remplacer par un équivalent », « Me contacter » ou « Ne pas remplacer ». Sans
            accord, le produit n&apos;est pas facturé et la différence est remboursée. Pour les produits vendus au
            poids, le prix final est ajusté à la pesée réelle, dans une marge de ±<Pending>10 %</Pending> annoncée.
          </>
        ),
      },
    ],
  },
  {
    id: "paiement",
    number: "Art. 7–8",
    heading: "Paiement — MTN MoMo et Airtel Money",
    blocks: [
      {
        type: "bullets",
        items: [
          "Moyens acceptés : MTN Mobile Money (MoMo), Airtel Money, paiement à la livraison (espèces ou Mobile Money). Les frais de retrait de l'opérateur sont à la charge du client et affichés avant validation.",
          "Le client saisit son numéro MTN ou Airtel, reçoit une demande de paiement sur son téléphone et la valide lui-même avec son code PIN. La commande n'est confirmée qu'après confirmation du paiement par l'opérateur.",
          <>
            En cas d&apos;échec ou d&apos;expiration de la demande, aucune somme n&apos;est due ; si le compte a été
            débité sans confirmation de commande, NOKI SERVICES rembourse sous <Pending>48 h</Pending> après
            vérification auprès de l&apos;opérateur.
          </>,
          "NOKI SERVICES ne connaît pas le code PIN Mobile Money du client et ne le demande jamais, ni par téléphone ni par message. Elle ne propose ni porte-monnaie, ni solde prépayé, ni avoir automatique.",
          "Une facture électronique comportant les mentions de l'article 15 (RCCM, NIU, désignation, quantités, prix unitaires et total, TVA, mode de paiement) est émise pour chaque commande (art. 14).",
        ],
      },
      {
        type: "p",
        text: (
          <>
            Point de vigilance juridique : l&apos;article 46 alinéa 2 de la Loi n° 36-2024 interdit toute vente
            conditionnée par l&apos;encaissement préalable des sommes d&apos;argent avant réception de la
            marchandise. NOKI SERVICES propose donc toujours le paiement à la livraison comme option ; le
            prépaiement reste un choix du client, jamais une condition. <Pending>Point à valider par un juriste</Pending>.
          </>
        ),
      },
    ],
  },
  {
    id: "livraison",
    number: "Art. 9–10",
    heading: "Livraison et annulation",
    blocks: [
      {
        type: "bullets",
        items: [
          "Le délai estimé est affiché avant la validation (indicatif : 10–15 min en centre-ville, 20–30 min hors centre pour la livraison express ; créneau choisi pour Noki Drive).",
          <>
            Le client doit être joignable et présent à l&apos;adresse indiquée. Après <Pending>2</Pending> tentatives
            d&apos;appel et <Pending>10</Pending> minutes d&apos;attente, la commande peut être annulée ; le colis est
            conservé en agence NOKI, où le client peut le retirer moyennant 500 FCFA.
          </>,
          "Retard : si la commande n'est pas livrée dans le délai annoncé, le client peut annuler sans frais depuis l'application et obtenir le remboursement intégral. Au-delà de 20 jours ouvrables de retard, il peut dénoncer le contrat sans pénalité (art. 18).",
          "Réception : le client vérifie la commande devant le livreur et signale toute anomalie dans l'application avec photo, sous 24 h (48 h pour un produit périmé). Le transfert des risques a lieu à la remise effective au client.",
          "Annulation avant préparation : gratuite tant que la commande n'est pas acceptée par le restaurant ou mise en préparation ; au-delà, des frais égaux au coût déjà engagé peuvent être retenus et affichés avant confirmation.",
        ],
      },
    ],
  },
  {
    id: "garanties",
    number: "Art. 11",
    heading: "Garanties et responsabilités spécifiques",
    blocks: [
      {
        type: "p",
        text: "Les produits bénéficient de la garantie légale de conformité : en cas de défaut, le client choisit entre réparation et remplacement aux frais du vendeur ; si c'est impossible, il restitue le bien et est remboursé (art. 53). Toute garantie commerciale supplémentaire est distinguée de la garantie légale (art. 63).",
      },
      {
        type: "cards",
        items: [
          {
            title: "Restauration",
            body: "Le restaurateur partenaire est seul responsable de la préparation, de la qualité, de l'hygiène et de l'emballage des repas. NOKI SERVICES répond uniquement du transport du sac scellé.",
          },
          {
            title: "Produits de santé",
            body: "Les produits de santé sont délivrés par des pharmacies partenaires agréées, seules responsables de la délivrance et du conseil. L'automédication relève de la seule responsabilité du client.",
          },
          {
            title: "Frais divers",
            body: "Retrait d'un colis en agence : 500 FCFA. Livraison d'un article échangé : payante, sauf erreur NOKI/commerçant. Retenue sur rétractation d'un produit ouvert et utilisé : 5 000 FCFA.",
          },
        ],
      },
    ],
  },
  {
    id: "force-majeure",
    number: "Art. 12",
    heading: "Force majeure",
    blocks: [
      {
        type: "p",
        text: "Aucune partie n'est responsable d'un manquement dû à un événement imprévisible, irrésistible et extérieur (intempéries graves, troubles, coupure générale des réseaux). Les sommes payées pour des commandes non exécutées sont remboursées.",
      },
    ],
  },
];

export default function CgvPage() {
  return (
    <LegalShell
      kicker="Centre légal · CGV"
      title="Conditions générales de vente"
      intro="Prix en FCFA, commande, paiement MTN MoMo / Airtel Money, livraison et garanties."
      version="0.1 (travail)"
      lastUpdated="9 décembre 2026"
    >
      {SECTIONS.map((section) => (
        <LegalSectionView section={section} key={section.id} />
      ))}
    </LegalShell>
  );
}
