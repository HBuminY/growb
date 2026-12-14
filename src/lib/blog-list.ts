/** Page size for GET /api/blog and the public index. */
export const BLOG_PAGE_SIZE = 9;

/** Public list endpoint. POST on the same path is the keyed ingest. */
export const BLOG_LIST_API = "/api/blog";

export const BLOG_FILTER_MAX = 100;

const BLOG_PAGE_MAX = 1000;

export type BlogListPost = {
  slug: string;
  header: string;
  title: string;
  writer: string;
  excerpt: string;
  sourceCount: number;
  published: string;
};

export type BlogListResponse = {
  posts: BlogListPost[];
  page: number;
  pageSize: number;
  total: number;
  pageCount: number;
  filter: string;
};

/** Missing or unusable `sayfa` stays on the first page of the public index. */
export function blogPageFromSearchParam(
  value: string | string[] | undefined,
): number {
  const raw = Array.isArray(value) ? value[0] : value;
  const page = parseBlogListPage(raw ?? null);
  return page ?? 1;
}

/** `null` when the client sent a page that is not a positive integer. */
export function parseBlogListPage(value: string | null): number | null {
  if (value == null || value === "") return 1;
  if (!/^[1-9]\d*$/.test(value)) return null;
  const page = Number(value);
  if (page > BLOG_PAGE_MAX) return null;
  return page;
}

export function parseBlogListFilter(value: string | null): string {
  return (value ?? "")
    .replace(/[\u0000-\u001f]+/g, " ")
    .trim()
    .slice(0, BLOG_FILTER_MAX);
}

export function isBlogListResponse(value: unknown): value is BlogListResponse {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  if (!Array.isArray(record.posts)) return false;
  if (
    typeof record.page !== "number" ||
    typeof record.pageCount !== "number" ||
    typeof record.total !== "number" ||
    typeof record.pageSize !== "number" ||
    typeof record.filter !== "string"
  ) {
    return false;
  }

  return record.posts.every((post) => {
    if (typeof post !== "object" || post === null) return false;
    const item = post as Record<string, unknown>;
    return (
      typeof item.slug === "string" &&
      typeof item.header === "string" &&
      typeof item.title === "string" &&
      typeof item.writer === "string" &&
      typeof item.excerpt === "string" &&
      typeof item.sourceCount === "number" &&
      typeof item.published === "string"
    );
  });
}
