import { createHash, timingSafeEqual } from "node:crypto";

import { connection, NextResponse } from "next/server";

import { createBlogPost, queryBlogPosts, serializeBlogList } from "@/lib/blog";
import { parseBlogPost } from "@/lib/blog-post";
import { parseBlogListFilter, parseBlogListPage } from "@/lib/blog-list";

function ingestAuthorized(header: string | null): boolean {
  const expected = process.env.BLOG_INGEST_KEY?.trim() ?? "";
  if (!expected || !header?.trim()) return false;

  const expectedHash = createHash("sha256").update(expected).digest();
  const providedHash = createHash("sha256").update(header.trim()).digest();
  return timingSafeEqual(expectedHash, providedHash);
}

/** Public page of posts. `filter` searches MySQL; an empty filter lists the page. */
export async function GET(request: Request) {
  await connection();
  const url = new URL(request.url);
  const page = parseBlogListPage(url.searchParams.get("page"));
  if (page == null) {
    return NextResponse.json(
      { error: "page must be a positive integer." },
      { status: 400 },
    );
  }

  const filter = parseBlogListFilter(url.searchParams.get("filter"));
  const list = await queryBlogPosts({ page, filter });
  if (!list) {
    return NextResponse.json(
      { error: "Blog posts are unavailable." },
      { status: 503 },
    );
  }

  return NextResponse.json(serializeBlogList(list), {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  if (!ingestAuthorized(request.headers.get("x-api-key"))) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { errors: ["Body must be a JSON object."] },
      { status: 400 },
    );
  }

  const parsed = parseBlogPost(body);
  if (!parsed.ok) {
    return NextResponse.json({ errors: parsed.errors }, { status: 400 });
  }

  const result = await createBlogPost(parsed.value);
  if (!result.created) {
    return NextResponse.json(
      { slug: result.slug, path: result.path },
      { status: 409 },
    );
  }

  return NextResponse.json(
    { slug: result.slug, path: result.path },
    { status: 201 },
  );
}
