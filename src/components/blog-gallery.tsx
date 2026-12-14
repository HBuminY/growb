"use client";

import { useState } from "react";
import Link from "next/link";

import { Updated } from "@/components/updated";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { blogPostPath } from "@/content/blog";

export type BlogGalleryPost = {
  slug: string;
  header: string;
  title: string;
  published: string;
};

function matches(post: BlogGalleryPost, query: string) {
  const needle = query.trim().toLocaleLowerCase("tr-TR");
  if (!needle) return true;
  return (
    post.header.toLocaleLowerCase("tr-TR").includes(needle) ||
    post.title.toLocaleLowerCase("tr-TR").includes(needle)
  );
}

export function BlogGallery({ posts }: { posts: readonly BlogGalleryPost[] }) {
  const [query, setQuery] = useState("");
  const visible = posts.filter((post) => matches(post, query));

  return (
    <div className="flex flex-col gap-8">
      <form
        role="search"
        className="max-w-md"
        onSubmit={(event) => event.preventDefault()}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="blog-search">Yazılarda ara</FieldLabel>
            <Input
              id="blog-search"
              type="search"
              value={query}
              placeholder="Başlık"
              autoComplete="off"
              onChange={(event) => setQuery(event.target.value)}
            />
          </Field>
        </FieldGroup>
      </form>

      {posts.length === 0 ? (
        <p className="text-foreground">Henüz yayınlanmış bir yazı yok.</p>
      ) : visible.length === 0 ? (
        <p className="text-foreground" aria-live="polite">
          Bu aramaya uyan yazı yok.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((post) => (
            <li key={post.slug}>
              <Link
                href={blogPostPath(post.slug)}
                className="block h-full rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle>{post.header}</CardTitle>
                    {post.title !== post.header ? (
                      <CardDescription>{post.title}</CardDescription>
                    ) : null}
                  </CardHeader>
                  <CardFooter>
                    <Updated date={post.published} />
                  </CardFooter>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
