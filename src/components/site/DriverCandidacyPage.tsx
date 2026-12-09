"use client";

import { AUDIENCE_COPY } from "./audienceContent";
import { QuickLeadForm } from "./QuickLeadForm";
import { useSiteLanguage } from "./LanguageProvider";

const AUDIENCE_PAGE = {
  taxi: {
    copyKey: "driversTaxi",
    page: "/chauffeurs/taxi",
    requestType: "taxi_driver",
    image: "/assets/hero/hero-taxi-mobilite.webp",
  },
  courier: {
    copyKey: "driversCourier",
    page: "/chauffeurs/livreur",
    requestType: "courier",
    image: "/assets/hero/hero-food-delivery.webp",
  },
} as const;

type DriverCandidacyPageProps = {
  activity: keyof typeof AUDIENCE_PAGE;
};

export function DriverCandidacyPage({ activity }: DriverCandidacyPageProps) {
  const { language } = useSiteLanguage();
  const { copyKey, page, requestType, image } = AUDIENCE_PAGE[activity];
  const copy = AUDIENCE_COPY[language][copyKey];

  return (
    <QuickLeadForm
      requestType={requestType}
      page={page}
      heroImage={{ src: image, alt: copy.title }}
      roleLabel={copy.roleLabel}
      roleDefault={copy.roleDefault}
      messageLabel={copy.messageLabel}
      messagePlaceholder={copy.messagePlaceholder}
      submitLabel={copy.submitLabel}
      title={copy.title}
      body={copy.body}
      defaultCity="Brazzaville"
    />
  );
}
