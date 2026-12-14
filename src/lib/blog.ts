import "server-only";

import { cacheLife, cacheTag, revalidatePath, revalidateTag } from "next/cache";
import { asc, desc, eq, sql } from "drizzle-orm";
import { unstable_rethrow } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";

import { blogPostPath } from "@/content/blog";
import { getDb } from "@/db/client";
import { mysqlConfigured } from "@/db/hostinger";
import { blogPostSources, blogPosts } from "@/db/schema";
import { contentExcerpt, type BlogPostInput } from "@/lib/blog-post";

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

const blogCacheTag = "blog";

const readPosts = cache(async (): Promise<BlogPostSummary[]> => {
  const db = getDb();
  const [rows, sourceCounts] = await Promise.all([
    db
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
      .orderBy(desc(blogPosts.createdAt), desc(blogPosts.id)),
    db
      .select({
        blogPostId: blogPostSources.blogPostId,
        count: sql<number>`count(*)`,
      })
      .from(blogPostSources)
      .groupBy(blogPostSources.blogPostId),
  ]);

  const countByPost = new Map(
    sourceCounts.map((item) => [item.blogPostId, Number(item.count)]),
  );

  return rows.map((row) => ({
    slug: row.slug,
    header: row.header,
    title: row.title,
    writer: row.writer,
    excerpt: contentExcerpt(row.content, 175),
    sourceCount: countByPost.get(row.id) ?? 0,
    createdAt: row.createdAt,
  }));
});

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

async function loadPosts(): Promise<BlogPostSummary[]> {
  "use cache";
  cacheLife("days");
  cacheTag(blogCacheTag);
  if (!mysqlConfigured()) return [];
  return readPosts();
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
export async function listBlogPostParams(): Promise<BlogPostSummary[]> {
  try {
    return await loadPosts();
  } catch (error) {
    unstable_rethrow(error);
    return [];
  }
}

export async function listBlogPosts(): Promise<BlogPostSummary[]> {
  try {
    return await loadPosts();
  } catch (error) {
    unstable_rethrow(error);
    return unavailable([]);
  }
}

/** Omits blog URLs when MySQL is unset or the cached read fails. */
export async function listBlogPostsForSitemap(): Promise<BlogPostSummary[]> {
  try {
    return await loadPosts();
  } catch (error) {
    unstable_rethrow(error);
    return unavailable([]);
  }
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
