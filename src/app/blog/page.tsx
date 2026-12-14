import { notFound } from "next/navigation";

import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { TextLink } from "@/components/text-link";
import { Updated } from "@/components/updated";
import { blogIndexPage, blogPostPath } from "@/content/blog";
import { homeCrumb } from "@/content/pages";
import { listBlogPosts } from "@/lib/blog";
import { toIsoDate } from "@/lib/dates";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, type Crumb } from "@/lib/structured-data";

const crumbs = [
  homeCrumb,
  { name: blogIndexPage.heading, path: blogIndexPage.path },
] as const satisfies readonly Crumb[];

export async function generateMetadata() {
  const posts = await listBlogPosts();
  if (posts.length === 0) notFound();
  return createMetadata(blogIndexPage);
}

export default async function BlogIndexPage() {
  const posts = await listBlogPosts();
  if (posts.length === 0) notFound();

  return (
    <article className="flex flex-col">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 sm:px-10">
          <Breadcrumb items={crumbs} />
          <PageHeader
            heading={blogIndexPage.heading}
            lede={blogIndexPage.description}
          />
        </div>
      </section>

      <section className="border-t border-border bg-paper py-14 sm:py-20">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <ul className="flex max-w-3xl flex-col gap-6">
            {posts.map((post) => (
              <li
                key={post.slug}
                className="flex flex-col gap-2 border-b border-border pb-6"
              >
                <TextLink href={blogPostPath(post.slug)}>{post.header}</TextLink>
                <Updated date={toIsoDate(post.createdAt)} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
