import Image from "next/image";

import { AUDIENCE_COPY } from "./audienceContent";
import type { Language } from "./content";

type ServicesSectionProps = {
  language: Language;
};

// Photo-backed service cards (Food, Courses, Taxi/Taxi Moto/Cargo,
// Marketplace) referenced by the mission brief's homepage architecture --
// one app, several real photographed use cases, not six separate landing
// pages, consistent with the Super App narrative.
export function ServicesSection({ language }: ServicesSectionProps) {
  const labels = AUDIENCE_COPY[language].superApp;
  const direction = language === "ar" ? "rtl" : "ltr";

  return (
    <section className="noki-services" id="services" aria-labelledby="noki-services-title" dir={direction}>
      <h6>{labels.servicesKicker}</h6>
      <h2 id="noki-services-title">{labels.servicesTitle}</h2>

      <div className="noki-services-grid">
        {labels.services.map((service) => (
          <div className="noki-service-card" key={service.key}>
            <div className="noki-service-card-visual">
              <Image src={service.image} alt="" width={640} height={420} unoptimized />
            </div>
            <div className="noki-service-card-body">
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
