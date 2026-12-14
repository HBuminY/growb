import { Breadcrumb } from "@/components/breadcrumb";
import { BlogGallery } from "@/components/blog-gallery";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { blogIndexPage } from "@/content/blog";
import { homeCrumb } from "@/content/pages";
import { listBlogPosts } from "@/lib/blog";
import { toIsoDate } from "@/lib/dates";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, type Crumb } from "@/lib/structured-data";

const crumbs = [
  homeCrumb,
  { name: blogIndexPage.heading, path: blogIndexPage.path },
] as const satisfies readonly Crumb[];

export const instant = false;

export const metadata = createMetadata(blogIndexPage);

export default async function BlogIndexPage() {
  const posts = await listBlogPosts();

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
          <BlogGallery
            posts={posts.map((post) => ({
              slug: post.slug,
              header: post.header,
              title: post.title,
              published: toIsoDate(post.createdAt),
            }))}
          />
        </div>
      </section>
    </article>
  );
}
