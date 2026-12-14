import "server-only";

import { cacheLife, cacheTag, revalidatePath, revalidateTag } from "next/cache";
import { asc, desc, eq, ne, sql, type SQL } from "drizzle-orm";
import { unstable_rethrow } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";

import { blogPostPath } from "@/content/blog";
import { getDb } from "@/db/client";
import { mysqlConfigured } from "@/db/hostinger";
import { blogPostSources, blogPosts } from "@/db/schema";
import { contentExcerpt, type BlogPostInput } from "@/lib/blog-post";
import {
  BLOG_FILTER_MAX,
  BLOG_PAGE_SIZE,
  type BlogListResponse,
} from "@/lib/blog-list";
import { toIsoDate } from "@/lib/dates";

export type BlogPostSummary = {
  slug: string;
  header: string;
  title: string;
  writer: string;
  excerpt: string;
  sourceCount: number;
  createdAt: Date;
};

export type BlogPostSourceRecord = {
  id: number;
  name: string;
  link: string;
};

export type BlogPostRecord = {
  slug: string;
  header: string;
  title: string;
  writer: string;
  content: string;
  createdAt: Date;
  sources: BlogPostSourceRecord[];
};

export type BlogCatalogEntry = {
  slug: string;
  createdAt: Date;
};

export type BlogListPage = {
  posts: BlogPostSummary[];
  page: number;
  pageSize: number;
  total: number;
  pageCount: number;
  filter: string;
  /** Newest post in the catalog. Present on an unfiltered page. */
  latest: Date | null;
};

const blogCacheTag = "blog";

function summaryColumns() {
  return {
    slug: blogPosts.slug,
    header: blogPosts.header,
    title: blogPosts.title,
    writer: blogPosts.writer,
    excerpt: sql<string>`substring(${blogPosts.content}, 1, 240)`,
    sourceCount: sql<number>`(
      select count(*) from blog_post_sources as post_sources
      where post_sources.blog_post_id = blog_posts.id
    )`.mapWith(Number),
    createdAt: blogPosts.createdAt,
  };
}

function toSummary(row: {
  slug: string;
  header: string;
  title: string;
  writer: string;
  excerpt: string | null;
  sourceCount: number | string;
  createdAt: Date;
}): BlogPostSummary {
  return {
    slug: row.slug,
    header: row.header,
    title: row.title,
    writer: row.writer,
    excerpt: contentExcerpt(row.excerpt ?? "", 175),
    sourceCount: Number(row.sourceCount),
    createdAt: row.createdAt,
  };
}

function asDate(value: unknown): Date | null {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value;
  if (typeof value === "string" || typeof value === "number") {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) return date;
  }
  return null;
}

/** Boolean-mode operators. A hyphen becomes a space so it is not a NOT term. */
function searchTokens(filter: string): string[] {
  return filter
    .replace(/[+\-<>()~*"@\\]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter((token) => [...token].length >= 3);
}

function likeContains(filter: string): string {
  return `%${filter.replace(/[\\%_]/g, (char) => `\\${char}`)}%`;
}

/**
 * Words of 3 or more characters use the FULLTEXT index as a prefix match.
 * Shorter text cannot use that index (`innodb_ft_min_token_size`), so it
 * scans with a Turkish case-insensitive LIKE.
 */
function blogSearchCondition(filter: string): SQL | undefined {
  if (!filter) return undefined;
  const tokens = searchTokens(filter);
  if (tokens.length === 0) {
    const pattern = likeContains(filter);
    return sql`(
      ${blogPosts.header} collate utf8mb4_turkish_ci like ${pattern}
      or ${blogPosts.title} collate utf8mb4_turkish_ci like ${pattern}
      or ${blogPosts.writer} collate utf8mb4_turkish_ci like ${pattern}
      or ${blogPosts.content} collate utf8mb4_turkish_ci like ${pattern}
    )`;
  }

  const against = tokens.map((token) => `+${token}*`).join(" ");
  return sql`match(${blogPosts.header}, ${blogPosts.title}, ${blogPosts.writer}, ${blogPosts.content}) against (${against} in boolean mode)`;
}

function emptyBlogList(page: number, filter: string): BlogListPage {
  return {
    posts: [],
    page,
    pageSize: BLOG_PAGE_SIZE,
    total: 0,
    pageCount: 0,
    filter,
    latest: null,
  };
}

async function readBlogPage(page: number, filter: string): Promise<BlogListPage> {
  const db = getDb();
  const condition = blogSearchCondition(filter);
  const offset = (page - 1) * BLOG_PAGE_SIZE;

  const rowsQuery = db.select(summaryColumns()).from(blogPosts);
  const filteredRows = condition ? rowsQuery.where(condition) : rowsQuery;
  const countQuery = db
    .select({ total: sql<number>`count(*)`.mapWith(Number) })
    .from(blogPosts);
  const filteredCount = condition ? countQuery.where(condition) : countQuery;
  const latestQuery = filter
    ? Promise.resolve([{ latest: null }])
    : db
        .select({
          latest: sql<Date | null>`max(${blogPosts.createdAt})`,
        })
        .from(blogPosts);

  const [rows, counts, latestRows] = await Promise.all([
    filteredRows
      .orderBy(desc(blogPosts.createdAt), desc(blogPosts.id))
      .limit(BLOG_PAGE_SIZE)
      .offset(offset),
    filteredCount,
    latestQuery,
  ]);

  const total = Number(counts[0]?.total ?? 0);
  return {
    posts: rows.map((row) => toSummary(row)),
    page,
    pageSize: BLOG_PAGE_SIZE,
    total,
    pageCount: total === 0 ? 0 : Math.ceil(total / BLOG_PAGE_SIZE),
    filter,
    latest: asDate(latestRows[0]?.latest),
  };
}

const readPost = cache(async (slug: string): Promise<BlogPostRecord | null> => {
  const db = getDb();
  const [post] = await db
    .select({
      id: blogPosts.id,
      slug: blogPosts.slug,
      header: blogPosts.header,
      title: blogPosts.title,
      writer: blogPosts.writer,
      content: blogPosts.content,
      createdAt: blogPosts.createdAt,
    })
    .from(blogPosts)
    .where(eq(blogPosts.slug, slug))
    .limit(1);

  if (!post) return null;

  const sources = await db
    .select({
      id: blogPostSources.id,
      name: blogPostSources.name,
      link: blogPostSources.link,
    })
    .from(blogPostSources)
    .where(eq(blogPostSources.blogPostId, post.id))
    .orderBy(asc(blogPostSources.sortOrder), asc(blogPostSources.id));

  return {
    slug: post.slug,
    header: post.header,
    title: post.title,
    writer: post.writer,
    content: post.content,
    createdAt: post.createdAt,
    sources,
  };
});

async function loadCatalog(): Promise<BlogCatalogEntry[]> {
  "use cache";
  cacheLife("days");
  cacheTag(blogCacheTag);
  if (!mysqlConfigured()) return [];
  const db = getDb();
  return db
    .select({ slug: blogPosts.slug, createdAt: blogPosts.createdAt })
    .from(blogPosts)
    .orderBy(desc(blogPosts.createdAt), desc(blogPosts.id));
}

async function loadBlogPage(page: number): Promise<BlogListPage> {
  "use cache";
  cacheLife("days");
  cacheTag(blogCacheTag);
  if (!mysqlConfigured()) return emptyBlogList(page, "");
  return readBlogPage(page, "");
}

async function loadRelated(slug: string): Promise<BlogPostSummary[]> {
  "use cache";
  cacheLife("days");
  cacheTag(blogCacheTag);
  if (!mysqlConfigured()) return [];
  const db = getDb();
  const rows = await db
    .select(summaryColumns())
    .from(blogPosts)
    .where(ne(blogPosts.slug, slug))
    .orderBy(desc(blogPosts.createdAt), desc(blogPosts.id))
    .limit(3);
  return rows.map((row) => toSummary(row));
}

async function loadPost(slug: string): Promise<BlogPostRecord | null> {
  "use cache";
  cacheLife("days");
  cacheTag(blogCacheTag);
  if (!mysqlConfigured()) return null;
  return readPost(slug);
}

/** Keeps the route request-time after a failed read, without a second query. */
async function unavailable<T>(empty: T): Promise<T> {
  await connection();
  return empty;
}

/** Slugs known at build time. A failed read leaves the route to render on request. */
export async function listBlogPostParams(): Promise<BlogCatalogEntry[]> {
  try {
    return await loadCatalog();
  } catch (error) {
    unstable_rethrow(error);
    return [];
  }
}

/** Omits blog URLs when MySQL is unset or the cached read fails. */
export async function listBlogPostsForSitemap(): Promise<BlogCatalogEntry[]> {
  try {
    return await loadCatalog();
  } catch (error) {
    unstable_rethrow(error);
    return unavailable([]);
  }
}

/** Three newer posts for the article footer. Does not load every body. */
export async function listRelatedBlogPosts(
  slug: string,
): Promise<BlogPostSummary[]> {
  try {
    return await loadRelated(slug);
  } catch (error) {
    unstable_rethrow(error);
    return unavailable([]);
  }
}

/**
 * Unfiltered pages are cached. A filter always reads MySQL.
 * `null` means the database could not be read.
 */
export async function queryBlogPosts(input: {
  page: number;
  filter: string;
}): Promise<BlogListPage | null> {
  const filter = input.filter.trim().slice(0, BLOG_FILTER_MAX);
  try {
    if (!filter) return await loadBlogPage(input.page);
    if (!mysqlConfigured()) return null;
    return await readBlogPage(input.page, filter);
  } catch (error) {
    unstable_rethrow(error);
    return unavailable(null);
  }
}

export function serializeBlogList(list: BlogListPage): BlogListResponse {
  return {
    posts: list.posts.map((post) => ({
      slug: post.slug,
      header: post.header,
      title: post.title,
      writer: post.writer,
      excerpt: post.excerpt,
      sourceCount: post.sourceCount,
      published: toIsoDate(post.createdAt),
    })),
    page: list.page,
    pageSize: list.pageSize,
    total: list.total,
    pageCount: list.pageCount,
    filter: list.filter,
  };
}

export async function getBlogPost(slug: string): Promise<BlogPostRecord | null> {
  try {
    return await loadPost(slug);
  } catch (error) {
    unstable_rethrow(error);
    return unavailable(null);
  }
}

function refreshBlog(path: string) {
  revalidateTag(blogCacheTag, { expire: 0 });
  revalidatePath("/blog");
  revalidatePath(path);
  revalidatePath("/sitemap.xml");
}

function isDuplicateKey(error: unknown): boolean {
  const seen = new Set<unknown>();
  let current: unknown = error;
  while (current && typeof current === "object" && !seen.has(current)) {
    seen.add(current);
    const record = current as {
      code?: unknown;
      errno?: unknown;
      cause?: unknown;
    };
    if (record.code === "ER_DUP_ENTRY" || record.errno === 1062) return true;
    current = record.cause;
  }
  return false;
}

export async function createBlogPost(input: BlogPostInput): Promise<
  | { created: true; slug: string; path: string }
  | { created: false; slug: string; path: string }
> {
  const path = blogPostPath(input.slug);
  const db = getDb();

  try {
    await db.transaction(async (tx) => {
      const inserted = await tx
        .insert(blogPosts)
        .values({
          slug: input.slug,
          header: input.header,
          title: input.title,
          writer: input.writer,
          content: input.content,
        })
        .$returningId();

      const id = inserted[0]?.id;
      if (id == null) {
        throw new Error("Insert did not return a blog post id.");
      }

      if (input.sources.length > 0) {
        await tx.insert(blogPostSources).values(
          input.sources.map((source, index) => ({
            blogPostId: id,
            name: source.name,
            link: source.link,
            sortOrder: index,
          })),
        );
      }
    });
  } catch (error) {
    if (isDuplicateKey(error)) {
      return { created: false, slug: input.slug, path };
    }
    throw error;
  }

  refreshBlog(path);
  return { created: true, slug: input.slug, path };
}
