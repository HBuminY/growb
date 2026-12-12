import type { Metadata } from "next";

import { site } from "@/config/site";
import type { SitePage } from "@/content/pages";

export function createMetadata(
  page: Pick<SitePage, "title" | "description" | "path">,
  options?: { absolute?: boolean },
): Metadata {
  return {
    title: options?.absolute ? { absolute: page.title } : page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      url: page.path,
      siteName: site.name,
      type: "website",
      locale: site.locale,
    },
    twitter: { card: "summary_large_image" },
  };
}
