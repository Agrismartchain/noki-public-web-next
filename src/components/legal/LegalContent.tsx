import type { ReactNode } from "react";

// Marks a field the source corpus left as [bracketed], not yet confirmed by
// NOKI (company name, RCCM, commission rates, specific delays...). Rendered
// as a clearly-labeled pending badge -- never silently filled in with an
// invented value, and never printed as a plain, final-looking fact.
export function Pending({ children }: { children: ReactNode }) {
  return (
    <span className="legal-pending" data-pending="">
      {children}
      <em>à confirmer</em>
    </span>
  );
}

export type LegalBlock =
  | { type: "p"; text: ReactNode }
  | { type: "bullets"; items: ReactNode[] }
  | { type: "cards"; items: { title: string; body: ReactNode }[] }
  | { type: "steps"; items: { title: string; body: ReactNode }[] }
  | { type: "table"; headers: string[]; rows: ReactNode[][] }
  | { type: "keyvalues"; items: { label: string; value: ReactNode }[] };

export type LegalSection = {
  id: string;
  number: string;
  heading: string;
  intro?: ReactNode;
  blocks: LegalBlock[];
};

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "p":
      return <p className="legal-p">{block.text}</p>;
    case "bullets":
      return (
        <ul className="legal-bullets">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case "cards":
      return (
        <div className="legal-cards">
          {block.items.map((card) => (
            <div className="legal-card" key={card.title}>
              <h4>{card.title}</h4>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      );
    case "steps":
      return (
        <div className="legal-steps">
          {block.items.map((step, i) => (
            <div className="legal-step" key={step.title}>
              <span className="legal-step-index">{i + 1}</span>
              <div>
                <h4>{step.title}</h4>
                <p>{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      );
    case "table":
      return (
        <div className="legal-table-wrap">
          <table className="legal-table">
            <thead>
              <tr>
                {block.headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "keyvalues":
      return (
        <div className="legal-keyvalues">
          {block.items.map((kv, i) => (
            <div className="legal-keyvalue" key={i}>
              <span>{kv.label}</span>
              <strong>{kv.value}</strong>
            </div>
          ))}
        </div>
      );
  }
}

export function LegalSectionView({ section }: { section: LegalSection }) {
  return (
    <section className="legal-section" id={section.id} aria-labelledby={`${section.id}-title`}>
      <div className="legal-section-head">
        <span className="legal-section-number">{section.number}</span>
        <h2 id={`${section.id}-title`}>{section.heading}</h2>
      </div>
      {section.intro ? <p className="legal-section-intro">{section.intro}</p> : null}
      <div className="legal-section-body">
        {section.blocks.map((block, i) => (
          <Block block={block} key={i} />
        ))}
      </div>
    </section>
  );
}
