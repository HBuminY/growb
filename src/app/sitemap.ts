import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/config/site";
import { pageList } from "@/content/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return pageList.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: page.updated,
  }));
}
