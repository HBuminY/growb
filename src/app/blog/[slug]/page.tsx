import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  BookOpenIcon,
  CalendarIcon,
  ClockIcon,
  PhoneIcon,
  UserIcon,
} from "lucide-react";

import { Breadcrumb } from "@/components/breadcrumb";
import { ButtonLink } from "@/components/button-link";
import { GrowBHoneycombWatermark } from "@/components/growb-logo";
import { JsonLd } from "@/components/json-ld";
import { TextLink } from "@/components/text-link";
import { Updated } from "@/components/updated";
import { site } from "@/config/site";
import { blogIndexPage, blogPostPath } from "@/content/blog";
import { homeCrumb, pages } from "@/content/pages";
import { getBlogPost, listBlogPostParams, listBlogPosts } from "@/lib/blog";
import {
  contentExcerpt,
  contentParagraphs,
  readingTimeMinutes,
  sourceHost,
} from "@/lib/blog-post";
import { formatUpdated, toIsoDate } from "@/lib/dates";
import { createMetadata } from "@/lib/metadata";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  type Crumb,
} from "@/lib/structured-data";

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

  const path = blogPostPath(post.slug);
  const description = contentExcerpt(post.content);

  return {
    ...createMetadata(
      {
        title: post.title,
        description,
        path,
      },
      { absolute: true },
    ),
    openGraph: {
      url: path,
      siteName: site.name,
      type: "article",
      locale: site.locale,
      publishedTime: post.createdAt.toISOString(),
      authors: [post.writer],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  if (slug === buildPlaceholderSlug) notFound();

  const [post, allPosts] = await Promise.all([
    getBlogPost(slug),
    listBlogPosts(),
  ]);
  if (!post) notFound();

  const postPath = blogPostPath(post.slug);
  const publishedIso = toIsoDate(post.createdAt);
  const excerpt = contentExcerpt(post.content);
  const paragraphs = contentParagraphs(post.content);
  const readMinutes = readingTimeMinutes(post.content);
  const otherPosts = allPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  const crumbs = [
    homeCrumb,
    { name: blogIndexPage.heading, path: blogIndexPage.path },
    { name: post.header, path: postPath },
  ] as const satisfies readonly Crumb[];

  return (
    <article className="flex flex-col">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={articleJsonLd({
          title: post.header,
          description: excerpt,
          path: postPath,
          published: publishedIso,
          updated: publishedIso,
          authorName: post.writer,
        })}
      />

      {/* Band 1: Studio Beige Article Hero */}
      <section className="relative overflow-hidden border-b border-border bg-[#ebe9df] py-12 sm:py-16">
        <GrowBHoneycombWatermark className="absolute -right-14 -bottom-16 h-56 w-auto opacity-[0.08] sm:h-68" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 sm:px-10">
          <Breadcrumb items={crumbs} />

          <header className="flex max-w-4xl flex-col gap-5">
            <h1 className="font-heading text-[clamp(1.85rem,4.5vw,3.15rem)] leading-[1.08] font-bold tracking-[-0.03em] text-balance text-foreground">
              {post.header}
            </h1>
            {post.title !== post.header ? (
              <p className="type-lede max-w-3xl text-foreground/80">
                {post.title}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-border pt-5 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <UserIcon className="size-4 text-leaf" aria-hidden="true" />
                <span>
                  Yazan{" "}
                  <strong className="font-semibold text-foreground">
                    {post.writer}
                  </strong>
                </span>
              </span>

              <span className="inline-flex items-center gap-2">
                <CalendarIcon className="size-4 text-leaf" aria-hidden="true" />
                <time dateTime={publishedIso}>
                  {formatUpdated(publishedIso)}
                </time>
              </span>

              <span className="inline-flex items-center gap-2 tabular-nums">
                <ClockIcon className="size-4 text-leaf" aria-hidden="true" />
                <span>{readMinutes} dk okuma</span>
              </span>

              {post.sources.length > 0 ? (
                <a
                  href="#kaynaklar"
                  className="inline-flex items-center gap-2 underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-leaf tabular-nums focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <BookOpenIcon
                    className="size-4 text-leaf"
                    aria-hidden="true"
                  />
                  <span>{post.sources.length} kaynak</span>
                </a>
              ) : null}
            </div>
          </header>
        </div>
      </section>

      {/* Band 2: Reading Canvas + Sticky Editorial Sidebar (Crisp White) */}
      <section className="bg-background py-14 sm:py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 sm:px-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start xl:gap-16">
          {/* Main prose + sources */}
          <div className="flex max-w-3xl flex-col gap-10">
            <div className="flex flex-col gap-6">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? "text-lg leading-[1.68] font-medium text-foreground sm:text-xl"
                      : "text-base leading-[1.8] text-foreground/90 sm:text-[1.0625rem]"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {post.sources.length > 0 ? (
              <section
                id="kaynaklar"
                aria-labelledby="kaynaklar-heading"
                className="flex flex-col gap-5 rounded-[6px] border border-border border-t-2 border-t-clay bg-paper p-6 sm:p-7"
              >
                <div className="flex flex-col gap-1">
                  <h2
                    id="kaynaklar-heading"
                    className="font-heading text-lg font-semibold text-foreground sm:text-xl"
                  >
                    Kaynaklar
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Bu yazıda başvurulan açık belgeler ve referans sayfaları.
                  </p>
                </div>

                <ol className="divide-y divide-border border-t border-border">
                  {post.sources.map((source, index) => (
                    <li key={source.id}>
                      <a
                        href={source.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-4 py-3.5 transition-colors hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        <div className="flex items-start gap-3.5">
                          <span className="font-serif text-base leading-snug italic text-muted-foreground tabular-nums">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div className="flex flex-col gap-0.5">
                            <span className="font-medium text-foreground transition-colors group-hover:text-leaf">
                              {source.name}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {sourceHost(source.link)}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRightIcon
                          className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-leaf"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <ButtonLink
                href={blogIndexPage.path}
                variant="outline"
                size="default"
              >
                <ArrowLeftIcon data-icon="inline-start" aria-hidden="true" />
                <span>Tüm yazılar</span>
              </ButtonLink>
              <Updated date={publishedIso} />
            </div>
          </div>

          {/* Sticky Editorial Aside */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-[8.5rem]">
            <div className="flex flex-col gap-4 rounded-[6px] border border-border border-t-2 border-t-clay/80 bg-paper p-6">
              <h2 className="font-heading text-base font-semibold text-foreground">
                Yazar ve yayın notu
              </h2>
              <dl className="flex flex-col gap-3 border-t border-border pt-4 text-sm">
                <div className="flex flex-col gap-0.5">
                  <dt className="text-xs text-muted-foreground">Yazan</dt>
                  <dd className="font-medium text-foreground">{post.writer}</dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="text-xs text-muted-foreground">Yayıncı</dt>
                  <dd className="font-medium text-foreground">{site.name}</dd>
                </div>
              </dl>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Bu yazı{" "}
                <TextLink href={pages.editorial.path}>
                  GrowB yayın ilkeleri
                </TextLink>{" "}
                doğrultusunda yayınlanmıştır. Ajans bilgilerine{" "}
                <TextLink href={pages.about.path}>Hakkımızda</TextLink>{" "}
                sayfasından ulaşabilirsiniz.
              </p>
            </div>

            {/* Dark Onyx CTA card echoing homepage proof band */}
            <div className="relative flex flex-col gap-5 overflow-hidden rounded-[6px] border border-white/12 border-t-2 border-t-clay bg-onyx p-6 text-paper">
              <GrowBHoneycombWatermark className="absolute -right-10 -bottom-12 h-36 w-auto opacity-[0.09]" />
              <div className="relative flex flex-col gap-2">
                <h2 className="font-heading text-xl leading-snug font-semibold text-paper">
                  İşiniz için{" "}
                  <span className="type-serif-accent font-normal text-clay">
                    net bir plan.
                  </span>
                </h2>
                <p className="text-sm leading-relaxed text-[#a8a79f]">
                  Web sitenizi, harita kaydınızı ve reklam bütçenizi birlikte
                  değerlendirelim.
                </p>
              </div>
              <div className="relative flex flex-col gap-3">
                <ButtonLink
                  href={pages.contact.path}
                  size="default"
                  className="w-full"
                >
                  <span>Görüşme isteyin</span>
                  <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
                </ButtonLink>
                <div className="flex items-center justify-between gap-3 border-t border-white/12 pt-3 text-xs">
                  <a
                    href={`tel:${site.phoneTel}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-paper tabular-nums transition-colors hover:text-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    <PhoneIcon
                      className="size-3.5 text-clay"
                      aria-hidden="true"
                    />
                    <span>{site.phoneDisplay}</span>
                  </a>
                  <Link
                    href={pages.prices.path}
                    className="text-[#a8a79f] underline decoration-white/25 underline-offset-4 transition-colors hover:text-clay hover:decoration-clay"
                  >
                    Fiyatlar
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Band 3: Other Articles (Warm Paper) */}
      {otherPosts.length > 0 ? (
        <section className="border-t border-border bg-paper py-14 sm:py-20">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 sm:px-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="type-title text-foreground">
                Diğer{" "}
                <span className="type-serif-accent font-normal">yazılar.</span>
              </h2>
              <Link
                href={blogIndexPage.path}
                className="inline-flex w-fit items-center gap-2 border-b border-foreground pb-1 text-sm font-medium text-foreground transition-colors hover:border-leaf hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <span>Tüm yazılar</span>
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherPosts.map((other) => {
                const otherDate = toIsoDate(other.createdAt);
                return (
                  <li key={other.slug} className="flex">
                    <Link
                      href={blogPostPath(other.slug)}
                      className="group flex h-full w-full flex-col justify-between gap-5 rounded-[6px] border border-border border-t-2 border-t-clay/75 bg-background p-6 transition-colors hover:border-leaf hover:border-t-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                      <div className="flex flex-col gap-2.5">
                        <time
                          dateTime={otherDate}
                          className="text-xs text-muted-foreground tabular-nums"
                        >
                          {formatUpdated(otherDate)}
                        </time>
                        <h3 className="font-heading text-lg leading-snug font-semibold text-foreground transition-colors group-hover:text-leaf">
                          {other.header}
                        </h3>
                        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                          {other.excerpt}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 border-t border-border pt-3.5 text-xs text-muted-foreground">
                        <span className="font-medium text-foreground/85">
                          {other.writer}
                        </span>
                        <ArrowUpRightIcon
                          className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-leaf"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : null}
    </article>
  );
}
