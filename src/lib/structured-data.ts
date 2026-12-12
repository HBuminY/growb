import { absoluteUrl, site, siteUrl } from "@/config/site";

export type Crumb = {
  name: string;
  path: string;
};

/**
 * Article JSON-LD for a future page that shows a headline, dates, a real author,
 * and an image. Do not call it until those values are visible on that page.
 * Invented authors, reviews, and ratings do not belong here.
 */
export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  published: string;
  updated: string;
  authorName: string;
  authorPath: string;
  imagePath: string;
}) {
  const origin = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    datePublished: input.published,
    dateModified: input.updated,
    mainEntityOfPage: absoluteUrl(input.path),
    image: [absoluteUrl(input.imagePath)],
    author: {
      "@type": "Person",
      name: input.authorName,
      url: absoluteUrl(input.authorPath),
    },
    publisher: { "@id": `${origin}/#organization` },
    inLanguage: site.language,
  };
}

export function siteGraphJsonLd() {
  const origin = siteUrl();
  const organization: Record<string, unknown> = {
    "@type": "Organization",
    "@id": `${origin}/#organization`,
    name: site.name,
    url: origin,
    description: site.publisherLine,
  };
  if (site.email) {
    organization.email = site.email;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        name: site.name,
        url: origin,
        description: site.publisherLine,
        publisher: { "@id": `${origin}/#organization` },
        inLanguage: site.language,
      },
    ],
  };
}

export function breadcrumbJsonLd(items: readonly Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
