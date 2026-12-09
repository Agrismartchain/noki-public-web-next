"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Footer } from "@/components/site/Footer";

import { LEGAL_NAV } from "./legalNav";

type LegalShellProps = {
  kicker: string;
  title: string;
  intro: ReactNode;
  version: string;
  lastUpdated: string;
  stats?: { value: string; unit?: string; label: string }[];
  children: ReactNode;
};

export function LegalShell({ kicker, title, intro, version, lastUpdated, stats, children }: LegalShellProps) {
  return (
    <div className="legal-page" dir="ltr">
      <header className="legal-topbar">
        <Link className="legal-brand" href="/legal" aria-label="Centre légal NOKI SERVICES">
          <Image src="/assets/brand/noki-logo-yellow.png" alt="" width={30} height={30} unoptimized />
          <span>Centre légal</span>
        </Link>
        <nav className="legal-topnav" aria-label="Politiques légales">
          {LEGAL_NAV.map((item) => (
            <Link href={item.href} key={item.key}>
              {item.shortLabel}
            </Link>
          ))}
        </nav>
        <div className="legal-topbar-actions">
          <Link href="/fr/contact">Contacter le support</Link>
        </div>
      </header>

      <div className="legal-draft-banner" role="note">
        <strong>Version de travail, non finalisée.</strong> Ce centre légal reprend le corpus préparé par l’équipe
        NOKI ; les champs marqués <Pending /> restent à confirmer (raison sociale, RCCM, délais et montants
        commerciaux) avant publication officielle. Langue de référence&nbsp;: français.
      </div>

      <section className="legal-hero">
        <p className="legal-hero-kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="legal-hero-intro">{intro}</p>
        <div className="legal-hero-meta">
          <span>Version {version}</span>
          <span>Dernière mise à jour&nbsp;: {lastUpdated}</span>
        </div>

        {stats ? (
          <div className="legal-stats">
            {stats.map((stat) => (
              <div className="legal-stat" key={stat.label}>
                <div className="legal-stat-value">
                  {stat.value}
                  {stat.unit ? <small>{stat.unit}</small> : null}
                </div>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        ) : null}
      </section>

      <main className="legal-main">{children}</main>

      <div className="legal-print-bar">
        <button type="button" onClick={() => window.print()} className="legal-print-btn">
          Imprimer cette page
        </button>
        <Link href="/legal">← Retour au centre légal</Link>
      </div>

      <div className="legal-footer-wrap">
        <Footer language="fr" />
      </div>
    </div>
  );
}

function Pending() {
  return <span className="legal-pending-inline">[à confirmer]</span>;
}
