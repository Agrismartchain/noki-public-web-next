import type { Metadata } from "next";
import Link from "next/link";

import { LegalShell } from "@/components/legal/LegalShell";
import { LEGAL_NAV } from "@/components/legal/legalNav";

export const metadata: Metadata = {
  title: "Centre légal | NOKI SERVICES",
  description:
    "Conditions d'utilisation et de vente, retours, paiements et données personnelles de NOKI SERVICES à Brazzaville.",
  robots: { index: false, follow: true },
};

export default function LegalHubPage() {
  return (
    <LegalShell
      kicker="Centre légal"
      title="Des règles claires, pour chaque commande."
      intro="Conditions d'utilisation et de vente, retours, paiements et données personnelles de NOKI SERVICES — rédigés selon le droit congolais : Loi n° 36-2024 sur la protection du consommateur et Loi n° 29-2019 sur les données personnelles."
      version="0.1 (travail)"
      lastUpdated="9 décembre 2026"
      stats={[
        { value: "14", unit: "jours ouvrables", label: "à compter de la livraison, pour changer d'avis sur un produit non périssable." },
        { value: "24–48", unit: "heures", label: "pour signaler un produit manquant, abîmé ou erroné. Au-delà, la réclamation n'est plus recevable." },
        { value: "0", unit: "FCFA", label: "de frais NOKI sur un remboursement MTN MoMo ou Airtel Money." },
        { value: "500", unit: "FCFA", label: "pour retirer votre colis en agence NOKI." },
      ]}
    >
      <section className="legal-hub-grid" aria-label="Nos conditions et politiques">
        <p className="legal-hub-grid-intro">
          Chaque texte est accessible avant toute commande et accepté au moment de l&apos;inscription.
        </p>
        <div className="legal-card-grid">
          {LEGAL_NAV.map((item) => (
            <Link className="legal-hub-card" href={item.href} key={item.key}>
              <h3>{item.label}</h3>
              <p>{item.description}</p>
              <span>Lire →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="legal-hub-note">
        <h2>Paiement</h2>
        <p>
          <strong>MTN MoMo, Airtel Money ou paiement à la livraison.</strong> Vous validez chaque paiement sur
          votre téléphone, avec votre propre code PIN. Les frais de l&apos;opérateur sont à votre charge et affichés
          avant validation ; les remboursements, eux, sont sans frais NOKI.
        </p>
        <p className="legal-hub-note-warning">
          NOKI ne vous demandera jamais votre code PIN, ni par appel, ni par SMS, ni par WhatsApp.
        </p>
      </section>
    </LegalShell>
  );
}
