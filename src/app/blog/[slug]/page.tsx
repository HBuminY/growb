import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { Updated } from "@/components/updated";
import { Badge } from "@/components/ui/badge";
import { blogIndexPage, blogPostPath } from "@/content/blog";
import { homeCrumb } from "@/content/pages";
import { getBlogPost, listBlogPostParams } from "@/lib/blog";
import { contentExcerpt, contentParagraphs } from "@/lib/blog-post";
import { toIsoDate } from "@/lib/dates";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, type Crumb } from "@/lib/structured-data";

type RouteParams = { slug: string };

/**
 * Cache Components requires generateStaticParams to return a param.
 * An empty blog has no slugs yet, so the build validates this stand-in
 * and the page responds with not-found. It is not a published URL.
 */
const buildPlaceholderSlug = "__placeholder__";

export const instant = false;

export async function generateStaticParams() {
  const posts = await listBlogPostParams();
  if (posts.length === 0) return [{ slug: buildPlaceholderSlug }];
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug === buildPlaceholderSlug) notFound();

  const post = await getBlogPost(slug);
  if (!post) notFound();

  return createMetadata(
    {
      title: post.title,
      description: contentExcerpt(post.content),
      path: blogPostPath(post.slug),
    },
    { absolute: true },
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  if (slug === buildPlaceholderSlug) notFound();

  const post = await getBlogPost(slug);
  if (!post) notFound();

  const crumbs = [
    homeCrumb,
    { name: blogIndexPage.heading, path: blogIndexPage.path },
    { name: post.header, path: blogPostPath(post.slug) },
  ] as const satisfies readonly Crumb[];

  const paragraphs = contentParagraphs(post.content);

  return (
    <article className="flex flex-col">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 sm:px-10">
          <Breadcrumb items={crumbs} />
          <header className="flex flex-col gap-4">
            <h1 className="type-display">{post.header}</h1>
            <p className="text-sm text-muted-foreground">Yazan {post.writer}</p>
            <Updated date={toIsoDate(post.createdAt)} />
          </header>
        </div>
      </section>

      <section className="border-t border-border bg-paper py-14 sm:py-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 sm:px-10">
          <div className="flex max-w-3xl flex-col gap-4">
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="leading-relaxed text-foreground">
                {paragraph}
              </p>
            ))}
          </div>

          {post.sources.length > 0 ? (
            <div className="flex max-w-3xl flex-col gap-4">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                Kaynaklar
              </h2>
              <ul className="flex flex-wrap gap-2">
                {post.sources.map((source) => (
                  <li key={source.id}>
                    <Badge
                      variant="outline"
                      className="h-auto max-w-full whitespace-normal px-3 py-1 text-left"
                      render={
                        <a
                          href={source.link}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      {source.name}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>
    </article>
  );
}
