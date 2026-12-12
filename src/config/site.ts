import { isIndexable } from "@/config/indexing";

export const site = {
  name: "GrowB",
  description:
    "İşinizi büyütecek gerçek çözüm sunan ajansınız. Web sitenizi, reklamınızı ve harita kaydınızı tek elden yürütürüz.",
  publisherLine: "GrowB Dijital Büyüme Ajansı.",
  locale: "tr_TR",
  language: "tr",
  copyrightYear: 2026,
  phoneDisplay: "0541 484 24 26",
  phoneTel: "+905414842426",
  hours: "Pazartesi–cumartesi, 09:00–19:00",
  instagram: "https://www.instagram.com/growb.dijital/",
  instagramHandle: "@growb.dijital",
  email: readContactEmail(),
} as const;

function readContactEmail() {
  const email =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "info@growbdijital.com";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("NEXT_PUBLIC_CONTACT_EMAIL is not a valid email address.");
  }
  return email;
}

/** Absolute origin with no trailing slash. Used for canonicals, the sitemap, and JSON-LD. */
export function siteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an absolute URL.");
  }
  if (
    isIndexable() &&
    (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
  ) {
    throw new Error(
      "Set NEXT_PUBLIC_SITE_URL to the public origin before indexing production.",
    );
  }
  return parsed.origin;
}

export function absoluteUrl(path: string) {
  if (path === "/") return siteUrl();
  return `${siteUrl()}${path}`;
}
