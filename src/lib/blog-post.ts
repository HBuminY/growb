const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const LIMITS = {
  slug: 191,
  header: 300,
  title: 300,
  writer: 120,
  content: 500_000,
  sourceName: 300,
  sourceLink: 2048,
  sources: 100,
} as const;

export type BlogPostSourceInput = {
  name: string;
  link: string;
};

export type BlogPostInput = {
  slug: string;
  header: string;
  title: string;
  writer: string;
  content: string;
  sources: BlogPostSourceInput[];
};

export type BlogPostParseResult =
  | { ok: true; value: BlogPostInput }
  | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasMarkup(value: string) {
  return value.includes("<") || value.includes(">");
}

function readPlainLine(
  value: unknown,
  field: string,
  max: number,
  errors: string[],
): string | undefined {
  if (typeof value !== "string") {
    errors.push(`${field} must be plain text.`);
    return undefined;
  }

  const text = value.trim();
  if (!text) {
    errors.push(`${field} is required.`);
    return undefined;
  }
  if (hasMarkup(text) || /[\r\n]/.test(text)) {
    errors.push(`${field} must be plain text.`);
    return undefined;
  }
  if (text.length > max) {
    errors.push(`${field} must be at most ${max} characters.`);
    return undefined;
  }
  return text;
}

function httpUrl(value: string): boolean {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return false;
  if (!url.hostname || url.username || url.password) return false;
  return true;
}

export function parseBlogPost(body: unknown): BlogPostParseResult {
  const errors: string[] = [];
  if (!isRecord(body)) {
    return { ok: false, errors: ["Body must be a JSON object."] };
  }

  const slug = readPlainLine(body.slug, "slug", LIMITS.slug, errors);
  if (slug && !SLUG_PATTERN.test(slug)) {
    errors.push(
      "slug must be lowercase letters, numbers, and single hyphens.",
    );
  }

  const header = readPlainLine(body.header, "header", LIMITS.header, errors);
  const title = readPlainLine(body.title, "title", LIMITS.title, errors);
  const writer = readPlainLine(body.writer, "writer", LIMITS.writer, errors);

  let content: string | undefined;
  if (typeof body.content !== "string") {
    errors.push("content must be plain text.");
  } else {
    content = body.content.replace(/^\s+|\s+$/g, "");
    if (!content) {
      errors.push("content is required.");
      content = undefined;
    } else if (hasMarkup(content)) {
      errors.push("content must be plain text.");
      content = undefined;
    } else if (content.length > LIMITS.content) {
      errors.push(`content must be at most ${LIMITS.content} characters.`);
      content = undefined;
    }
  }

  const sources: BlogPostSourceInput[] = [];
  if (!Array.isArray(body.sources)) {
    errors.push("sources must be an array.");
  } else if (body.sources.length > LIMITS.sources) {
    errors.push(`sources must contain at most ${LIMITS.sources} items.`);
  } else {
    body.sources.forEach((item, index) => {
      const field = `sources[${index}]`;
      if (!isRecord(item)) {
        errors.push(`${field} must be an object with name and link.`);
        return;
      }
      const name = readPlainLine(
        item.name,
        `${field}.name`,
        LIMITS.sourceName,
        errors,
      );
      let link: string | undefined;
      if (typeof item.link !== "string") {
        errors.push(`${field}.link must be an http or https URL.`);
      } else {
        link = item.link.trim();
        if (
          !link ||
          link.length > LIMITS.sourceLink ||
          hasMarkup(link) ||
          !httpUrl(link)
        ) {
          errors.push(`${field}.link must be an http or https URL.`);
          link = undefined;
        }
      }
      if (name && link) sources.push({ name, link });
    });
  }

  if (
    errors.length > 0 ||
    !slug ||
    !header ||
    !title ||
    !writer ||
    !content
  ) {
    return {
      ok: false,
      errors: errors.length > 0 ? errors : ["Invalid blog post."],
    };
  }

  return {
    ok: true,
    value: { slug, header, title, writer, content, sources },
  };
}

/** Opening of the visible text, so the meta description is already on the page. */
export function contentExcerpt(content: string, max = 160): string {
  const flat = content.replace(/\s+/g, " ").trim();
  if (flat.length <= max) return flat;
  const cut = flat.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return (space > 40 ? cut.slice(0, space) : cut).trim();
}

export function contentParagraphs(content: string): string[] {
  return content
    .replace(/\r\n/g, "\n")
    .split(/\n+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

export function readingTimeMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function sourceHost(link: string): string {
  try {
    return new URL(link).hostname.replace(/^www\./, "");
  } catch {
    return link;
  }
}
