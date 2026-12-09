import type { ReactNode } from "react";

import "../globals.css";

// /legal/* sits outside src/app/[locale] (French-only, not part of the
// locale switcher) and there is no shared src/app/layout.tsx, so this
// supplies its own <html>/<body> -- same "multiple root layouts" pattern as
// src/app/track/layout.tsx -- and is what actually loads globals.css (and
// therefore every .legal-* rule) for these pages.
export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
