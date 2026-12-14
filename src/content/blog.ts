export const blogIndexPage = {
  path: "/blog",
  title: "Yazılar",
  heading: "Yazılar",
  description:
    "GrowB’nin yayınladığı yazılar. Her yazının başlığı, yazarı ve kaynakları kendi sayfasında durur.",
  /** YYYY-MM-DD. Used when the index has no stored posts yet. */
  updated: "2026-12-14",
} as const;

export function blogPostPath(slug: string) {
  return `${blogIndexPage.path}/${slug}`;
}

/** Page 1 is the bare index path. Later pages stay crawlable links. */
export function blogIndexHref(page: number) {
  if (!Number.isInteger(page) || page <= 1) return blogIndexPage.path;
  return `${blogIndexPage.path}?sayfa=${page}`;
}
