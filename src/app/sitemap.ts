import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/config/site";
import { blogIndexPage, blogPostPath } from "@/content/blog";
import { pageList } from "@/content/pages";
import { listBlogPostsForSitemap } from "@/lib/blog";
import { toIsoDate } from "@/lib/dates";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = pageList.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: page.updated,
  }));

  const posts = await listBlogPostsForSitemap();
  const blogUpdated =
    posts.length > 0 ? toIsoDate(posts[0].createdAt) : blogIndexPage.updated;

  return [
    ...pages,
    { url: absoluteUrl(blogIndexPage.path), lastModified: blogUpdated },
    ...posts.map((post) => ({
      url: absoluteUrl(blogPostPath(post.slug)),
      lastModified: toIsoDate(post.createdAt),
    })),
  ];
}
