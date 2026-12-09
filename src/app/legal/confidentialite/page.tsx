import type { Metadata } from "next";

import { LegalShell } from "@/components/legal/LegalShell";
import { LegalSectionView, Pending, type LegalSection } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  title: "Politique de confidentialité | NOKI SERVICES",
  description:
    "Données collectées par NOKI SERVICES, finalités, destinataires, transferts, sécurité et vos droits (Loi n° 29-2019).",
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
        text: "NOKI SERVICES collecte uniquement les données nécessaires pour livrer, payer, sécuriser et améliorer le service, ne les vend jamais, et permet à chaque utilisateur d'y accéder, de les corriger et de les supprimer. Cette politique applique la Loi n° 29-2019 du 10 octobre 2019, la Convention de Malabo (ratifiée par la Loi n° 43-2020) et l'article 3 de la Loi n° 36-2024.",
      },
    ],
  },
  {
    id: "responsable",
    number: "6.1",
    heading: "Responsable du traitement",
    blocks: [
      {
        type: "keyvalues",
        items: [
          { label: "Éditeur", value: <Pending>Dénomination sociale</Pending> },
          { label: "Adresse", value: <Pending>Adresse du siège, Brazzaville</Pending> },
          { label: "DPO", value: <Pending>Nom, e-mail, téléphone</Pending> },
        ],
      },
      {
        type: "p",
        text: "La désignation d'un délégué à la protection des données (DPO) est recommandée compte tenu du volume de données traitées (géolocalisation, paiements).",
      },
    ],
  },
  {
    id: "donnees",
    number: "6.2",
    heading: "Données collectées, finalités et données sensibles",
    blocks: [
      {
        type: "p",
        text: "NOKI SERVICES ne collecte pas de données de santé, d'origine, d'opinions ou de religion. Une commande en pharmacie ou un commentaire du type « sans porc » peut révéler une information sensible : ces données sont utilisées uniquement pour exécuter la commande et ne servent jamais au profilage.",
      },
      {
        type: "p",
        text: "Le service est destiné aux personnes majeures ; aucune donnée n'est collectée sciemment auprès de mineurs à des fins marketing.",
      },
    ],
  },
  {
    id: "destinataires",
    number: "6.3",
    heading: "Destinataires des données",
    blocks: [
      {
        type: "bullets",
        items: [
          "Livreurs : prénom, téléphone masqué si possible, adresse et instructions — pendant la seule durée de la course.",
          "Restaurants et marchands partenaires : contenu de la commande et prénom ; jamais le numéro complet ni les données de paiement.",
          "Prestataires de paiement : MTN Congo (MoMo) et Airtel Congo (Airtel Money), uniquement le numéro et le montant nécessaires à la transaction.",
          <>
            Prestataires techniques : hébergement <Pending>nom de l&apos;hébergeur</Pending>, envoi de SMS,
            cartographie, analyse d&apos;audience — liés par contrat de sous-traitance avec obligations de
            confidentialité et de sécurité.
          </>,
          "Autorités : sur réquisition légale uniquement.",
        ],
      },
      {
        type: "p",
        text: "NOKI SERVICES ne vend ni ne loue les données de ses utilisateurs.",
      },
    ],
  },
  {
    id: "transferts",
    number: "6.4",
    heading: "Transferts hors du Congo",
    blocks: [
      {
        type: "p",
        text: (
          <>
            Certaines données peuvent être hébergées ou traitées hors du Congo (
            <Pending>pays d&apos;hébergement des serveurs</Pending>) ou partagées entre les filiales NOKI SERVICES
            des pays desservis. Conformément à la Loi n° 29-2019, ces transferts n&apos;ont lieu que vers des pays
            assurant un niveau de protection suffisant ou sous garanties contractuelles appropriées ; la liste des
            pays destinataires est disponible auprès du DPO.
          </>
        ),
      },
    ],
  },
  {
    id: "securite",
    number: "6.5",
    heading: "Sécurité",
    blocks: [
      {
        type: "p",
        text: "Chiffrement des échanges (TLS), chiffrement des données sensibles au repos, contrôle d'accès par rôle, authentification forte des comptes administrateurs, journalisation, sauvegardes, masquage des numéros entre client et livreur, sensibilisation du personnel. En cas de violation de données présentant un risque pour les utilisateurs, NOKI SERVICES informe les personnes concernées et l'autorité de protection compétente dans les meilleurs délais.",
      },
    ],
  },
  {
    id: "droits",
    number: "6.6",
    heading: "Vos droits",
    intro: "Toute personne dispose d'un droit :",
    blocks: [
      {
        type: "bullets",
        items: [
          "d'information sur les traitements la concernant ;",
          "d'accès et d'obtention d'une copie de ses données ;",
          "de rectification des données inexactes ;",
          "d'opposition, pour motif légitime, et sans motif pour la prospection commerciale ;",
          "d'effacement (suppression du compte), sous réserve des données à conserver légalement (factures) ;",
          "de retrait du consentement à tout moment (marketing, géolocalisation en arrière-plan).",
        ],
      },
      {
        type: "p",
        text: (
          <>
            Exercice : depuis l&apos;application (Profil &gt; Confidentialité), ou par écrit à{" "}
            <Pending>dpo@…</Pending>. Réponse sous <Pending>30 jours</Pending>. Une pièce justificative
            d&apos;identité peut être demandée en cas de doute. En cas de désaccord, l&apos;utilisateur peut saisir
            la Commission de protection des données à caractère personnel prévue par la Loi n° 29-2019, ou les
            juridictions compétentes.
          </>
        ),
      },
    ],
  },
  {
    id: "prospection",
    number: "6.7–6.8",
    heading: "Prospection commerciale et modifications",
    blocks: [
      {
        type: "p",
        text: "Les SMS, e-mails et notifications promotionnels ne sont envoyés qu'avec le consentement préalable de l'utilisateur, recueilli par une case non pré-cochée. Chaque message comporte un moyen simple de se désinscrire (lien, mot-clé STOP, réglage dans l'application). Les notifications de suivi de commande ne sont pas de la prospection.",
      },
      {
        type: "p",
        text: "Toute modification substantielle de cette politique est notifiée dans l'application avant son entrée en vigueur ; la date de dernière mise à jour figure en tête de la politique.",
      },
    ],
  },
];

export default function ConfidentialitePage() {
  return (
    <LegalShell
      kicker="Centre légal · Confidentialité"
      title="Politique de confidentialité"
      intro="Ce que nous collectons, pourquoi, avec qui c'est partagé, et comment exercer vos droits."
      version="0.1 (travail)"
      lastUpdated="9 décembre 2026"
    >
      {SECTIONS.map((section) => (
        <LegalSectionView section={section} key={section.id} />
      ))}
    </LegalShell>
  );
}
