import { createHash, timingSafeEqual } from "node:crypto";

import { NextResponse } from "next/server";

import { createBlogPost } from "@/lib/blog";
import { parseBlogPost } from "@/lib/blog-post";

function ingestAuthorized(header: string | null): boolean {
  const expected = process.env.BLOG_INGEST_KEY?.trim() ?? "";
  if (!expected || !header?.trim()) return false;

  const expectedHash = createHash("sha256").update(expected).digest();
  const providedHash = createHash("sha256").update(header.trim()).digest();
  return timingSafeEqual(expectedHash, providedHash);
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
