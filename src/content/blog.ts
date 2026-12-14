export const blogIndexPage = {
  path: "/blog",
  title: "Yazılar",
  heading: "Yazılar",
  description:
    "GrowB’nin yayınladığı yazılar. Her yazının başlığı, yazarı ve kaynakları kendi sayfasında durur.",
} as const;

export function blogPostPath(slug: string) {
  return `${blogIndexPage.path}/${slug}`;
}
