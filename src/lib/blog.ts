import "server-only";

import { asc, desc, eq } from "drizzle-orm";
import { unstable_rethrow } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";

import { blogPostPath } from "@/content/blog";
import { getDb } from "@/db/client";
import { mysqlConfigured } from "@/db/hostinger";
import { blogPostSources, blogPosts } from "@/db/schema";
import type { BlogPostInput } from "@/lib/blog-post";

export type BlogPostSummary = {
  slug: string;
  header: string;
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

const readPosts = cache(async (): Promise<BlogPostSummary[]> => {
  return getDb()
    .select({
      slug: blogPosts.slug,
      header: blogPosts.header,
      createdAt: blogPosts.createdAt,
    })
    .from(blogPosts)
    .orderBy(desc(blogPosts.createdAt), desc(blogPosts.id));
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

async function readPostsOrEmpty(): Promise<BlogPostSummary[]> {
  try {
    return await readPosts();
  } catch (error) {
    unstable_rethrow(error);
    return [];
  }
}

export async function listBlogPosts(): Promise<BlogPostSummary[]> {
  await connection();
  return readPostsOrEmpty();
}

/** Omits blog URLs when MySQL is unset or cannot be reached. */
export async function listBlogPostsForSitemap(): Promise<BlogPostSummary[]> {
  if (!mysqlConfigured()) return [];
  return readPostsOrEmpty();
}

export async function getBlogPost(slug: string): Promise<BlogPostRecord | null> {
  await connection();
  try {
    return await readPost(slug);
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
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

  return { created: true, slug: input.slug, path };
}
