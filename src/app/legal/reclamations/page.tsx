import type { Metadata } from "next";

import { LegalShell } from "@/components/legal/LegalShell";
import { LegalSectionView, Pending, type LegalSection } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  title: "Réclamations et règlement des litiges | NOKI SERVICES",
  description: "Procédure de réclamation NOKI SERVICES, délais de réponse, recours externes et compétence judiciaire.",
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
        text: (
          <>
            Toute réclamation est traitée gratuitement en ligne, avec un accusé de réception immédiat et une
            réponse motivée sous <Pending>5 jours ouvrables</Pending> ; le client garde toujours le droit de saisir
            l&apos;administration ou le juge. L&apos;article 24 de la Loi n° 36-2024 impose d&apos;indiquer la
            procédure de plainte dans l&apos;offre, et l&apos;article 110 encourage les e-commerçants à proposer un
            règlement en ligne gratuit et transparent.
          </>
        ),
      },
    ],
  },
  {
    id: "etapes",
    number: "Procédure",
    heading: "Étapes de traitement",
    blocks: [
      {
        type: "steps",
        items: [
          {
            title: "Réclamation",
            body: (
              <>
                Depuis la commande (« Signaler un problème »), par chat, WhatsApp (<Pending>+242 528 66 00</Pending>
                ) ou e-mail (<Pending>support@…</Pending>). Un numéro de ticket est attribué.
              </>
            ),
          },
          {
            title: "Réponse",
            body: (
              <>
                Sous <Pending>24 h</Pending> pour un problème de livraison ou de repas ; sous{" "}
                <Pending>5 jours ouvrables</Pending> pour les autres cas. Toute décision de refus est motivée par
                écrit.
              </>
            ),
          },
          {
            title: "Réexamen",
            body: (
              <>
                Si le client n&apos;est pas satisfait, il demande un réexamen par un responsable du service client,
                qui répond sous <Pending>10 jours ouvrables</Pending>.
              </>
            ),
          },
        ],
      },
    ],
  },
  {
    id: "recours",
    number: "Recours externes",
    heading: "Recours externes (sans obligation d'épuiser les étapes précédentes)",
    blocks: [
      {
        type: "bullets",
        items: [
          "Direction générale de la consommation et de la répression des fraudes commerciales (ministère du Commerce), dont les agents assermentés constatent les infractions (art. 92) ;",
          "Associations de consommateurs agréées, qui peuvent agir pour plusieurs consommateurs lésés (art. 111 à 113) ;",
          "Commission de protection des données à caractère personnel, pour les questions de données ;",
          "Juridictions compétentes de la République du Congo.",
        ],
      },
    ],
  },
  {
    id: "preuve",
    number: "Preuve et compétence",
    heading: "Charge de la preuve, interprétation et compétence",
    blocks: [
      {
        type: "p",
        text: "Charge de la preuve : en cas de litige, il appartient au professionnel de prouver qu'il a respecté ses obligations d'information et d'exécution (art. 12 et 112) — d'où l'importance de conserver les confirmations, horodatages, photos de livraison et versions des CGV.",
      },
      {
        type: "p",
        text: "Interprétation : les clauses ambiguës s'interprètent en faveur du consommateur (art. 6).",
      },
      {
        type: "p",
        text: (
          <>
            Compétence : droit congolais applicable. Pour un consommateur, le tribunal compétent est celui de son
            domicile ou du lieu de livraison ; pour un professionnel, le Tribunal de commerce de{" "}
            <Pending>Brazzaville</Pending>.
          </>
        ),
      },
    ],
  },
];

export default function ReclamationsPage() {
  return (
    <LegalShell
      kicker="Centre légal · Réclamations"
      title="Réclamations et règlement des litiges"
      intro="Comment signaler un problème, les délais de réponse, et les recours disponibles en dehors de NOKI."
      version="0.1 (travail)"
      lastUpdated="9 décembre 2026"
    >
      {SECTIONS.map((section) => (
        <LegalSectionView section={section} key={section.id} />
      ))}
    </LegalShell>
  );
}
