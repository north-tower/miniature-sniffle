export const SITE_NAME = "AfyaGold Distributors Kenya";
export const SITE_SHORT_NAME = "AfyaGold";
export const SITE_TAGLINE =
  "Livestock nutrition for Kenyan farms, families and wholesale partners.";
export const SITE_DESCRIPTION =
  "AfyaGold dairy mineral and livestock growth supplements for Kenyan farmers, retailers and stockists. Browse products and enquire on WhatsApp.";
export const SITE_LOCALE = "en_KE";
export const SITE_LOGO_PATH = "/assets/afyagold-logo.jpeg";

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");

  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionHost) return `https://${productionHost.replace(/\/$/, "")}`;

  const previewHost = process.env.VERCEL_URL?.trim();
  if (previewHost) return `https://${previewHost.replace(/\/$/, "")}`;

  return "http://localhost:3000";
}

export function absoluteUrl(path = "/"): string {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
