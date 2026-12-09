import type { Metadata } from "next";

import { LegalShell } from "@/components/legal/LegalShell";
import { LegalSectionView, Pending, type LegalSection } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  title: "Mentions légales | NOKI SERVICES",
  description: "Identification de l'éditeur, hébergeur et directeur de publication du site NOKI SERVICES.",
  robots: { index: false, follow: true },
};

const SECTIONS: LegalSection[] = [
  {
    id: "editeur",
    number: "Éditeur",
    heading: "Identification de l'éditeur",
    intro: "Conformément à l'article 23 de la Loi n° 36-2024, qui oblige tout vendeur à distance à afficher son identité et ses coordonnées.",
    blocks: [
      {
        type: "keyvalues",
        items: [
          { label: "Dénomination sociale", value: "NOKI SERVICES" },
          { label: "Forme juridique", value: <Pending>à confirmer</Pending> },
          { label: "Capital social", value: <Pending>à confirmer</Pending> },
          { label: "RCCM", value: <Pending>à confirmer</Pending> },
          { label: "NIU", value: <Pending>à confirmer</Pending> },
          { label: "Siège social", value: <Pending>Brazzaville, adresse à confirmer</Pending> },
          { label: "Directeur de publication", value: <Pending>à confirmer</Pending> },
          { label: "Contact support", value: <Pending>e-mail / téléphone à confirmer</Pending> },
        ],
      },
    ],
  },
  {
    id: "hebergeur",
    number: "Hébergement",
    heading: "Hébergeur",
    blocks: [
      {
        type: "keyvalues",
        items: [
          { label: "Hébergeur du site", value: <Pending>à confirmer</Pending> },
          { label: "Pays d'hébergement des données", value: <Pending>à confirmer</Pending> },
        ],
      },
    ],
  },
  {
    id: "activite",
    number: "Activité",
    heading: "Code d'activité et activités connexes",
    blocks: [
      {
        type: "p",
        text: "Le Décret n° 2008-445 du 15 novembre 2008 institue la nomenclature des activités commerciales ; tout commerçant déclare son activité selon cette nomenclature et reçoit un code à 11 chiffres de la Direction générale du commerce.",
      },
      {
        type: "p",
        text: (
          <>
            Activité principale recommandée : 52.4, avec 60.3, 64.1 et 72.3 comme activités connexes. Code exact
            à 4 chiffres AFRISTAT : <Pending>à vérifier auprès du guichet unique</Pending>.
          </>
        ),
      },
    ],
  },
  {
    id: "propriete",
    number: "Propriété",
    heading: "Propriété intellectuelle",
    blocks: [
      {
        type: "p",
        text: "La marque NOKI SERVICES, les logos, l'interface et les contenus du site sont protégés au titre de l'Accord de Bangui révisé (OAPI). Toute reproduction sans autorisation écrite est interdite.",
      },
    ],
  },
];

export default function MentionsLegalesPage() {
  return (
    <LegalShell
      kicker="Centre légal · Mentions légales"
      title="Mentions légales"
      intro="Identification de l'éditeur du site et de l'application NOKI SERVICES."
      version="0.1 (travail)"
      lastUpdated="9 décembre 2026"
    >
      {SECTIONS.map((section) => (
        <LegalSectionView section={section} key={section.id} />
      ))}
    </LegalShell>
  );
}
