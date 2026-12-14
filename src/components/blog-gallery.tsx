"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BookOpenIcon,
  SearchIcon,
  XIcon,
} from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { GrowBHoneycombWatermark } from "@/components/growb-logo";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { blogPostPath } from "@/content/blog";
import { pages } from "@/content/pages";
import { formatUpdated } from "@/lib/dates";

export type BlogGalleryPost = {
  slug: string;
  header: string;
  title: string;
  writer: string;
  excerpt: string;
  sourceCount: number;
  published: string;
};

function matches(post: BlogGalleryPost, query: string) {
  const needle = query.trim().toLocaleLowerCase("tr-TR");
  if (!needle) return true;
  return (
    post.header.toLocaleLowerCase("tr-TR").includes(needle) ||
    post.title.toLocaleLowerCase("tr-TR").includes(needle) ||
    post.excerpt.toLocaleLowerCase("tr-TR").includes(needle) ||
    post.writer.toLocaleLowerCase("tr-TR").includes(needle)
  );
}

export function BlogGallery({ posts }: { posts: readonly BlogGalleryPost[] }) {
  const [query, setQuery] = useState("");
  const trimmedQuery = query.trim();
  const isSearching = trimmedQuery.length > 0;
  const visible = isSearching
    ? posts.filter((post) => matches(post, trimmedQuery))
    : posts;

  if (posts.length === 0) {
    return (
      <div className="relative flex flex-col gap-6 overflow-hidden rounded-[6px] border border-border border-t-2 border-t-clay bg-paper p-8 sm:p-10">
        <GrowBHoneycombWatermark className="absolute -right-10 -bottom-12 h-44 w-auto opacity-[0.09]" />
        <div className="relative flex max-w-xl flex-col gap-2">
          <h2 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
            Henüz yayınlanmış bir yazı yok.
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Yeni yazılar eklendikçe burada listelenir. Bu sırada hizmetlerimizi
            ve paket kapsamlarını inceleyebilirsiniz.
          </p>
        </div>
        <div className="relative flex flex-wrap items-center gap-3">
          <ButtonLink href={pages.services.path} size="default">
            <span>Hizmetleri inceleyin</span>
            <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href={pages.contact.path} variant="outline" size="default">
            Görüşme isteyin
          </ButtonLink>
        </div>
      </div>
    );
  }

  const featured = !isSearching ? visible[0] : undefined;
  const gridPosts = featured ? visible.slice(1) : visible;

  return (
    <div className="flex flex-col gap-10">
      {/* Search bar + live count */}
      <div className="flex flex-col gap-4 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
        <form
          role="search"
          className="w-full max-w-md"
          onSubmit={(event) => event.preventDefault()}
        >
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="blog-search">Yazılarda ara</FieldLabel>
              <div className="relative">
                <SearchIcon
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="blog-search"
                  type="search"
                  value={query}
                  placeholder="Başlık, konu veya yazar…"
                  autoComplete="off"
                  onChange={(event) => setQuery(event.target.value)}
                  className="h-11 pr-10 pl-9"
                />
                {isSearching ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Aramayı temizle"
                    className="absolute top-1/2 right-2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-[4px] text-muted-foreground transition-colors hover:bg-paper hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <XIcon className="size-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </Field>
          </FieldGroup>
        </form>

        <p
          aria-live="polite"
          className="text-sm text-muted-foreground tabular-nums"
        >
          {isSearching
            ? `${visible.length} sonuç bulundu (toplam ${posts.length} yazı)`
            : `Toplam ${posts.length} yazı`}
        </p>
      </div>

      {visible.length === 0 ? (
        <div
          aria-live="polite"
          className="flex flex-col items-start gap-4 rounded-[6px] border border-border bg-paper p-7 sm:p-8"
        >
          <p className="font-heading text-lg font-semibold text-foreground">
            “{trimmedQuery}” için eşleşen yazı bulunamadı.
          </p>
          <p className="text-sm text-muted-foreground">
            Farklı bir kelime deneyebilir veya tüm yazıları tekrar
            görüntüleyebilirsiniz.
          </p>
          <Button
            type="button"
            variant="outline"
            size="default"
            onClick={() => setQuery("")}
          >
            Tüm yazıları göster
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {/* Featured latest post */}
          {featured ? (
            <Link
              href={blogPostPath(featured.slug)}
              className="group relative block overflow-hidden rounded-[6px] border-2 border-clay/80 bg-paper p-7 transition-colors hover:border-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:p-9"
            >
              <GrowBHoneycombWatermark className="absolute -right-16 -bottom-20 h-60 w-auto opacity-[0.09]" />
              <div className="relative grid gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-10">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold tracking-wider text-leaf uppercase">
                    <span>Son yazı</span>
                    <span className="text-border" aria-hidden="true">
                      /
                    </span>
                    <time
                      dateTime={featured.published}
                      className="font-medium tracking-normal text-muted-foreground normal-case"
                    >
                      {formatUpdated(featured.published)}
                    </time>
                  </div>
                  <h2 className="type-title text-foreground transition-colors group-hover:text-leaf">
                    {featured.header}
                  </h2>
                  {featured.title !== featured.header ? (
                    <p className="font-heading text-sm font-medium text-muted-foreground sm:text-base">
                      {featured.title}
                    </p>
                  ) : null}
                  <p className="max-w-2xl text-base leading-relaxed text-foreground/85">
                    {featured.excerpt}
                  </p>
                </div>

                <div className="flex flex-col gap-4 border-t border-border pt-5 lg:items-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground lg:justify-end">
                    <span>
                      Yazan{" "}
                      <strong className="font-semibold text-foreground">
                        {featured.writer}
                      </strong>
                    </span>
                    {featured.sourceCount > 0 ? (
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <BookOpenIcon
                          className="size-3.5 text-leaf"
                          aria-hidden="true"
                        />
                        <span>{featured.sourceCount} kaynak</span>
                      </span>
                    ) : null}
                  </div>
                  <span className="inline-flex w-fit items-center gap-2 border-b-2 border-clay pb-1 font-heading text-sm font-semibold text-foreground transition-colors group-hover:border-leaf group-hover:text-leaf sm:text-base">
                    <span>Yazıyı oku</span>
                    <ArrowRightIcon
                      className="size-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </Link>
          ) : null}

          {/* Uniform editorial card grid */}
          {gridPosts.length > 0 ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {gridPosts.map((post, index) => {
                const displayNumber = String(
                  featured ? index + 2 : index + 1,
                ).padStart(2, "0");

                return (
                  <li key={post.slug} className="flex">
                    <Link
                      href={blogPostPath(post.slug)}
                      className="group flex h-full w-full flex-col justify-between gap-6 rounded-[6px] border border-border border-t-2 border-t-clay/80 bg-paper p-6 transition-colors hover:border-leaf hover:border-t-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:p-7"
                    >
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-serif text-base italic text-muted-foreground tabular-nums">
                            {displayNumber}
                          </span>
                          <time
                            dateTime={post.published}
                            className="text-xs text-muted-foreground tabular-nums"
                          >
                            {formatUpdated(post.published)}
                          </time>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <h2 className="font-heading text-lg leading-snug font-semibold text-foreground transition-colors group-hover:text-leaf sm:text-xl">
                            {post.header}
                          </h2>
                          {post.title !== post.header ? (
                            <p className="text-xs font-medium text-muted-foreground">
                              {post.title}
                            </p>
                          ) : null}
                        </div>

                        <p className="line-clamp-3 text-sm leading-relaxed text-foreground/80">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="font-medium text-foreground/85">
                            {post.writer}
                          </span>
                          {post.sourceCount > 0 ? (
                            <span className="tabular-nums">
                              {post.sourceCount} kaynak
                            </span>
                          ) : null}
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 font-heading text-xs font-semibold text-foreground transition-colors group-hover:text-leaf">
                          <span>Oku</span>
                          <ArrowUpRightIcon
                            className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-leaf"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>
      )}
    </div>
  );
}
