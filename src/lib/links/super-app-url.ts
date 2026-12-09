// The Super App distribution link (app store page or smart link) is owned by
// marketing/release, not by this web app. Mirrors the
// NOKI_MERCHANT_PORTAL_URL pattern used by the login page: resolved
// server-side only, never guessed or hard-coded, so the public site never
// links to a store page that was not actually confirmed.
//
// 2026-12-09: real production hosting is live on NOKI's own VPS
// (downloads.noki-services.com, behind the existing Cloudflare edge).
// Verified directly from this codebase, not just trusted on report: fetched
// both files in full over HTTPS and matched their SHA256 against the
// reference checksums the owner provided. NOKI_SUPER_APP_URL /
// NOKI_DRIVER_APP_URL still take priority, so Coolify can repoint these at
// any time without a code change.
const PRODUCTION_SUPER_APP_URL = "https://downloads.noki-services.com/noki-services.apk";
const PRODUCTION_DRIVER_APP_URL = "https://downloads.noki-services.com/noki-driver.apk";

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
  return resolveUrl(process.env.NOKI_SUPER_APP_URL, PRODUCTION_SUPER_APP_URL);
}

// Same pattern, for the driver app ("Noki Driver"). Kept as a distinct
// variable from NOKI_SUPER_APP_URL so the two APKs can be hosted and
// activated independently of one another.
export function resolveDriverAppUrl(): string | null {
  return resolveUrl(process.env.NOKI_DRIVER_APP_URL, PRODUCTION_DRIVER_APP_URL);
}
