import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";

import { BlogGallery } from "@/components/blog-gallery";
import { Breadcrumb } from "@/components/breadcrumb";
import { GrowBHoneycombWatermark } from "@/components/growb-logo";
import { JsonLd } from "@/components/json-ld";
import { TextLink } from "@/components/text-link";
import { Updated } from "@/components/updated";
import { site } from "@/config/site";
import { blogIndexPage } from "@/content/blog";
import { homeCrumb, pages } from "@/content/pages";
import { blogPageFromSearchParam } from "@/lib/blog-list";
import { queryBlogPosts } from "@/lib/blog";
import { formatUpdated, toIsoDate } from "@/lib/dates";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, type Crumb } from "@/lib/structured-data";

const crumbs = [
  homeCrumb,
  { name: blogIndexPage.heading, path: blogIndexPage.path },
] as const satisfies readonly Crumb[];

export const instant = false;

export const metadata = createMetadata(blogIndexPage);

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ sayfa?: string | string[] }>;
}) {
  const page = blogPageFromSearchParam((await searchParams).sayfa);
  const listed = await queryBlogPosts({ page, filter: "" });
  const posts = listed?.posts ?? [];
  const total = listed?.total ?? 0;
  const pageCount = listed?.pageCount ?? 0;
  const blogUpdated = listed?.latest
    ? toIsoDate(listed.latest)
    : blogIndexPage.updated;
  const whatsappUrl = `https://wa.me/${site.phoneTel.replace("+", "")}`;

  return (
    <article className="flex flex-col">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      {/* Band 1: Studio Beige Editorial Hero */}
      <section className="relative overflow-hidden border-b border-border bg-[#ebe9df] py-12 sm:py-16">
        <GrowBHoneycombWatermark className="absolute -right-14 -bottom-16 h-60 w-auto opacity-[0.09] sm:h-72" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 sm:px-10">
          <Breadcrumb items={crumbs} />

          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-12">
            <header className="flex flex-col gap-5">
              <h1 className="type-display text-foreground">
                GrowB{" "}
                <span className="type-serif-accent font-normal">yazıları.</span>
              </h1>
              <p className="type-lede max-w-2xl text-foreground/85">
                {blogIndexPage.description}
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm">
                <Link
                  href={pages.editorial.path}
                  className="inline-flex items-center gap-1.5 border-b border-foreground pb-0.5 font-medium text-foreground transition-colors hover:border-leaf hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <span>Yayın ilkelerimiz</span>
                  <ArrowRightIcon className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href={pages.about.path}
                  className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <span>Yayıncı hakkında</span>
                </Link>
              </div>
            </header>

            <dl className="grid grid-cols-2 gap-5 rounded-[6px] border border-border border-t-2 border-t-clay bg-background p-5 sm:p-6">
              <div className="flex flex-col gap-1">
                <dt className="text-xs font-medium text-muted-foreground">
                  Yayınlanan yazı
                </dt>
                <dd className="font-heading text-2xl font-bold text-foreground tabular-nums">
                  {total}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs font-medium text-muted-foreground">
                  Son yayın
                </dt>
                <dd className="font-heading text-base font-semibold text-foreground tabular-nums sm:text-lg">
                  {total > 0 ? (
                    <time dateTime={blogUpdated}>
                      {formatUpdated(blogUpdated)}
                    </time>
                  ) : (
                    "Hazırlanıyor"
                  )}
                </dd>
              </div>
              <div className="col-span-2 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                Her yazı, gerçek bir yazar adı ve doğrulayabileceğiniz kaynak
                bağlantılarıyla{" "}
                <TextLink href={pages.editorial.path}>yayın ilkelerine</TextLink>{" "}
                göre hazırlanır.
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Band 2: Searchable Editorial Gallery (Crisp White) */}
      <section className="bg-background py-14 sm:py-20">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <BlogGallery
            posts={posts.map((post) => ({
              slug: post.slug,
              header: post.header,
              title: post.title,
              writer: post.writer,
              excerpt: post.excerpt,
              sourceCount: post.sourceCount,
              published: toIsoDate(post.createdAt),
            }))}
            page={listed?.page ?? page}
            pageCount={pageCount}
            total={total}
          />
        </div>
      </section>

      {/* Band 3: Closing Next Steps (Warm Paper, matching homepage rhythm) */}
      <section className="relative overflow-hidden border-t border-border bg-paper py-16 sm:py-20">
        <GrowBHoneycombWatermark className="absolute -top-10 -right-12 h-56 w-auto opacity-[0.07] sm:h-72" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 sm:px-10">
          <div className="flex flex-col gap-2">
            <h2 className="type-title text-foreground">
              İşiniz için{" "}
              <span className="type-serif-accent font-normal">konuşalım.</span>
            </h2>
            <p className="max-w-xl text-muted-foreground">
              Web siteniz, Google Harita kaydınız veya reklam bütçenizle ilgili
              doğrudan değerlendirme isteyebilirsiniz.
            </p>
          </div>

          <div className="flex flex-col divide-y divide-border border-y border-border">
            <Link
              href={pages.contact.path}
              className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <span className="font-heading text-xl font-medium text-foreground transition-colors group-hover:text-leaf sm:text-2xl">
                Ön görüşme isteyin
              </span>
              <ArrowRightIcon
                className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-leaf"
                aria-hidden="true"
              />
            </Link>
            <Link
              href={pages.services.path}
              className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <span className="font-heading text-xl font-medium text-foreground transition-colors group-hover:text-leaf sm:text-2xl">
                Tüm hizmetleri inceleyin
              </span>
              <ArrowRightIcon
                className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-leaf"
                aria-hidden="true"
              />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <span className="font-heading text-xl font-medium text-foreground transition-colors group-hover:text-leaf sm:text-2xl">
                WhatsApp’tan doğrudan yazın
              </span>
              <ArrowUpRightIcon
                className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-leaf"
                aria-hidden="true"
              />
            </a>
          </div>

          <Updated date={blogUpdated} />
        </div>
      </section>
    </article>
  );
}
