import type { Metadata } from "next";

import { LegalShell } from "@/components/legal/LegalShell";
import { LegalSectionView, Pending, type LegalSection } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  title: "Conditions chauffeurs et livreurs | NOKI SERVICES",
  description: "Statut, obligations, sécurité et données des chauffeurs et livreurs partenaires NOKI SERVICES.",
  robots: { index: false, follow: true },
};

const SECTIONS: LegalSection[] = [
  {
    id: "statut",
    number: "8.2",
    heading: "Statut",
    blocks: [
      {
        type: "p",
        text: (
          <>
            Les livreurs et chauffeurs sont <Pending>salariés de NOKI SERVICES</Pending> ou{" "}
            <Pending>prestataires indépendants immatriculés</Pending> — le choix retenu doit être validé au regard
            du Code du travail (Loi n° 45-75 du 15 mars 1975 modifiée) : un lien de subordination réel (horaires
            imposés, sanctions, exclusivité) peut entraîner une requalification en contrat de travail. Le salaire
            minimum (SMIG) est de 70 400 FCFA par mois depuis le 1er janvier 2025 (Décret n° 2024-2762).
          </>
        ),
      },
      {
        type: "p",
        text: (
          <>
            Activité réservée : le transport urbain ou routier figure parmi les activités réservées aux nationaux
            (Loi n° 19-2005, art. 11). <Pending>Point à vérifier pour les livreurs indépendants étrangers.</Pending>
          </>
        ),
      },
    ],
  },
  {
    id: "obligations",
    number: "8.2",
    heading: "Obligations",
    blocks: [
      {
        type: "bullets",
        items: [
          "Permis de conduire valide, assurance du véhicule et assurance responsabilité civile.",
          "Casque et équipement de protection, respect du Code de la route.",
          "Vérification de l'âge pour la remise d'alcool.",
          "Courtoisie, confidentialité des adresses et numéros des clients.",
          "Interdiction d'ouvrir les colis scellés.",
          <>
            Encaissement du paiement à la livraison selon la procédure et reversement sous <Pending>24 h</Pending>.
          </>,
        ],
      },
    ],
  },
  {
    id: "securite-donnees",
    number: "8.2",
    heading: "Sécurité et données",
    blocks: [
      {
        type: "p",
        text: "La géolocalisation du livreur est active uniquement pendant les heures de service. Les données des clients sont effacées de l'application livreur à la fin de la course.",
      },
    ],
  },
];

export default function ChauffeursPage() {
  return (
    <LegalShell
      kicker="Centre légal · Chauffeurs & livreurs"
      title="Conditions chauffeurs et livreurs"
      intro="Statut, obligations, sécurité et traitement des données des chauffeurs et livreurs partenaires."
      version="0.1 (travail)"
      lastUpdated="9 décembre 2026"
    >
      {SECTIONS.map((section) => (
        <LegalSectionView section={section} key={section.id} />
      ))}
    </LegalShell>
  );
}
