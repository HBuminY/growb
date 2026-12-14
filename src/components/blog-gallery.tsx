"use client";

import { useEffect, useState } from "react";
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
import { blogIndexHref, blogPostPath } from "@/content/blog";
import { pages } from "@/content/pages";
import {
  BLOG_LIST_API,
  BLOG_PAGE_SIZE,
  isBlogListResponse,
  type BlogListPost,
  type BlogListResponse,
} from "@/lib/blog-list";
import { formatUpdated } from "@/lib/dates";

export type BlogGalleryPost = BlogListPost;

const SEARCH_DEBOUNCE_MS = 300;

function pageWindow(current: number, count: number): Array<number | "gap"> {
  if (count <= 7) {
    return Array.from({ length: count }, (_, index) => index + 1);
  }

  const pages = new Set<number>([
    1,
    count,
    current,
    current - 1,
    current + 1,
    current - 2,
    current + 2,
  ]);
  const sorted = [...pages]
    .filter((page) => page >= 1 && page <= count)
    .sort((left, right) => left - right);
  const items: Array<number | "gap"> = [];
  sorted.forEach((page, index) => {
    const previous = sorted[index - 1];
    if (previous !== undefined && page - previous > 1) items.push("gap");
    items.push(page);
  });
  return items;
}

function useBlogSearch(query: string) {
  const [submitted, setSubmitted] = useState("");
  const [searchPage, setSearchPage] = useState(1);
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<BlogListResponse | null>(null);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    const delay = trimmed.length > 0 ? SEARCH_DEBOUNCE_MS : 0;
    const timeout = window.setTimeout(() => {
      setSubmitted(trimmed);
      setSearchPage(1);
      setFailed(false);
      setPending(trimmed.length > 0);
    }, delay);
    return () => window.clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    if (!submitted) return;

    const controller = new AbortController();
    const params = new URLSearchParams({
      page: String(searchPage),
      filter: submitted,
    });

    fetch(`${BLOG_LIST_API}?${params}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Blog search failed.");
        const body: unknown = await response.json();
        if (controller.signal.aborted) return;
        if (!isBlogListResponse(body)) throw new Error("Blog search failed.");
        setResult(body);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setResult(null);
        setFailed(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setPending(false);
      });

    return () => controller.abort();
  }, [submitted, searchPage, attempt]);

  return {
    submitted,
    searchPage,
    setSearchPage: (next: number) => {
      setFailed(false);
      setPending(true);
      setSearchPage(next);
    },
    retry: () => {
      setFailed(false);
      setPending(true);
      setAttempt((value) => value + 1);
    },
    result,
    pending,
    failed,
  };
}

function BlogPager({
  page,
  pageCount,
  hrefFor,
  onPage,
}: {
  page: number;
  pageCount: number;
  hrefFor?: (page: number) => string;
  onPage?: (page: number) => void;
}) {
  if (pageCount <= 1) return null;

  const itemClass =
    "inline-flex h-10 min-w-10 items-center justify-center rounded-[4px] border border-border px-3 text-sm font-medium text-foreground transition-colors hover:border-leaf hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
  const currentClass =
    "inline-flex h-10 min-w-10 items-center justify-center rounded-[4px] border border-foreground bg-foreground px-3 text-sm font-medium text-background";
  const idleClass =
    "inline-flex h-10 items-center px-3 text-sm text-muted-foreground";

  function control(target: number, label: string) {
    const disabled = target < 1 || target > pageCount;
    if (disabled) {
      return (
        <span className={idleClass} aria-disabled="true">
          {label}
        </span>
      );
    }
    if (hrefFor) {
      return (
        <Link href={hrefFor(target)} className={itemClass}>
          {label}
        </Link>
      );
    }
    return (
      <button type="button" className={itemClass} onClick={() => onPage?.(target)}>
        {label}
      </button>
    );
  }

  return (
    <nav
      aria-label="Sayfa seçimi"
      className="flex flex-col items-center gap-4 border-t border-border pt-8 sm:flex-row sm:justify-between"
    >
      {control(page - 1, "Önceki")}
      <ol className="flex flex-wrap items-center justify-center gap-2">
        {pageWindow(page, pageCount).map((item, index) =>
          item === "gap" ? (
            <li key={`gap-${index}`} aria-hidden="true" className="px-1 text-muted-foreground">
              …
            </li>
          ) : (
            <li key={item}>
              {item === page ? (
                <span className={currentClass} aria-current="page">
                  {item}
                </span>
              ) : hrefFor ? (
                <Link href={hrefFor(item)} className={itemClass}>
                  {item}
                </Link>
              ) : (
                <button
                  type="button"
                  className={itemClass}
                  onClick={() => onPage?.(item)}
                >
                  {item}
                </button>
              )}
            </li>
          ),
        )}
      </ol>
      {control(page + 1, "Sonraki")}
    </nav>
  );
}

export function BlogGallery({
  posts,
  page,
  pageCount,
  total,
}: {
  posts: readonly BlogGalleryPost[];
  page: number;
  pageCount: number;
  total: number;
}) {
  const [query, setQuery] = useState("");
  const search = useBlogSearch(query);
  const trimmedQuery = query.trim();
  const isSearching = search.submitted.length > 0;
  const activeResult =
    search.result && search.result.filter === search.submitted
      ? search.result
      : null;
  const visible = isSearching ? (activeResult?.posts ?? []) : posts;
  const visiblePage = isSearching ? (activeResult?.page ?? search.searchPage) : page;
  const visiblePageCount = isSearching
    ? (activeResult?.pageCount ?? 0)
    : pageCount;
  const visibleTotal = isSearching ? (activeResult?.total ?? 0) : total;
  const pageSize = activeResult?.pageSize ?? BLOG_PAGE_SIZE;

  if (total === 0) {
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

  const featured = !isSearching && page === 1 ? visible[0] : undefined;
  const gridPosts = featured ? visible.slice(1) : visible;
  const numberOffset = (visiblePage - 1) * pageSize;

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
                {trimmedQuery.length > 0 ? (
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
          {isSearching && search.pending
            ? "Aranıyor…"
            : isSearching
              ? `${visibleTotal} sonuç bulundu`
              : `Toplam ${total} yazı`}
        </p>
      </div>

      {isSearching && search.pending && !activeResult ? (
        <p aria-live="polite" className="text-sm text-muted-foreground">
          Aranıyor…
        </p>
      ) : isSearching && search.failed ? (
        <div
          aria-live="polite"
          className="flex flex-col items-start gap-4 rounded-[6px] border border-border bg-paper p-7 sm:p-8"
        >
          <p className="font-heading text-lg font-semibold text-foreground">
            Arama şu an yapılamıyor.
          </p>
          <p className="text-sm text-muted-foreground">
            Biraz sonra yeniden deneyebilirsiniz.
          </p>
          <Button
            type="button"
            variant="outline"
            size="default"
            onClick={search.retry}
          >
            Yeniden dene
          </Button>
        </div>
      ) : visible.length === 0 ? (
        <div
          aria-live="polite"
          className="flex flex-col items-start gap-4 rounded-[6px] border border-border bg-paper p-7 sm:p-8"
        >
          {isSearching ? (
            <>
              <p className="font-heading text-lg font-semibold text-foreground">
                “{search.submitted}” için eşleşen yazı bulunamadı.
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
            </>
          ) : (
            <>
              <p className="font-heading text-lg font-semibold text-foreground">
                Bu sayfada yazı yok.
              </p>
              <ButtonLink href={blogIndexHref(1)} variant="outline" size="default">
                İlk sayfaya dön
              </ButtonLink>
            </>
          )}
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
                  numberOffset + (featured ? index + 2 : index + 1),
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
          {isSearching ? (
            <BlogPager
              page={search.searchPage}
              pageCount={visiblePageCount}
              onPage={search.setSearchPage}
            />
          ) : (
            <BlogPager page={page} pageCount={pageCount} hrefFor={blogIndexHref} />
          )}
        </div>
      )}
    </div>
  );
}
