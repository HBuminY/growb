import { absoluteUrl, site, siteUrl } from "@/config/site";

export type Crumb = {
  name: string;
  path: string;
};

/**
 * Article JSON-LD describing only what the page visibly renders: headline,
 * excerpt, publication date, real visible writer, and optional author/image URLs
 * when those also appear on the page.
 */
export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  published: string;
  updated?: string;
  authorName: string;
  authorPath?: string;
  imagePath?: string;
}) {
  const origin = siteUrl();
  const author: Record<string, unknown> = {
    "@type": "Person",
    name: input.authorName,
  };
  if (input.authorPath) {
    author.url = absoluteUrl(input.authorPath);
  }

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    datePublished: input.published,
    dateModified: input.updated ?? input.published,
    mainEntityOfPage: absoluteUrl(input.path),
    author,
    publisher: { "@id": `${origin}/#organization` },
    inLanguage: site.language,
  };

  if (input.imagePath) {
    data.image = [absoluteUrl(input.imagePath)];
  }

  return data;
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
  if (site.instagram) {
    organization.sameAs = [site.instagram];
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
