// The Super App distribution link (app store page or smart link) is owned by
// marketing/release, not by this web app. Mirrors the
// NOKI_MERCHANT_PORTAL_URL pattern used by the login page: resolved
// server-side only, never guessed or hard-coded, so the public site never
// links to a store page that was not actually confirmed.
//
// Interim fallback (2026-12-09, explicit owner decision): until a real
// HTTPS CDN/VPS hosts the APKs, the owner authorized distributing them
// straight from the Google Drive files they provided. NOKI_SUPER_APP_URL /
// NOKI_DRIVER_APP_URL still take priority and should be set to the real
// hosted URLs as soon as that infrastructure exists -- replace the
// fallback below at that point.
//
// 2026-12-09 update: both files were moved into a dedicated "Noki Services
// APKs" Drive folder and re-shared as read-only ("anyone with the link",
// role: reader -- verified, no writer access and no Google account
// required). The file IDs below are unchanged by that move. Verified
// behavior of this exact URL shape: Drive serves an interstitial warning
// page first ("this file is too large to scan for viruses" / "Download
// anyway") for both APKs, not a direct one-click binary -- this is a
// genuine extra step for visitors, not a broken link, until real hosting
// replaces it.
const DRIVE_FALLBACK_SUPER_APP_URL =
  "https://drive.google.com/uc?export=download&id=1349SuFzOqO0tIybVnFloHI5iqDLH_jb6";
const DRIVE_FALLBACK_DRIVER_APP_URL =
  "https://drive.google.com/uc?export=download&id=15HfY-IcREi4HP5YMbtzA0FlvJO8tDbZz";

function resolveUrl(envValue: string | undefined, fallback: string): string | null {
  const raw = envValue?.trim() || fallback;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

export function resolveSuperAppUrl(): string | null {
  return resolveUrl(process.env.NOKI_SUPER_APP_URL, DRIVE_FALLBACK_SUPER_APP_URL);
}

// Same pattern, for the driver app ("Noki Driver"). Kept as a distinct
// variable from NOKI_SUPER_APP_URL so the two APKs can be hosted and
// activated independently of one another.
export function resolveDriverAppUrl(): string | null {
  return resolveUrl(process.env.NOKI_DRIVER_APP_URL, DRIVE_FALLBACK_DRIVER_APP_URL);
}
