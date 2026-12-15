/**
 * Tables for the Hostinger MySQL database.
 * Drizzle Kit reads this file. After a table change, run `npm run db:generate`.
 * The server applies the SQL in drizzle/ when it starts and MySQL credentials are set.
 * Hostinger's build runner cannot reach the database, so the build does not migrate.
 * List order uses `blog_posts_created_idx`. Search uses a FULLTEXT index in
 * custom SQL migrations: Drizzle Kit has no FULLTEXT builder.
 */
import {
  index,
  int,
  longtext,
  mysqlTable,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";

export const blogPosts = mysqlTable(
  "blog_posts",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    slug: varchar("slug", { length: 191 }).notNull().unique(),
    /** Visible h1. Plain text. */
    header: varchar("header", { length: 300 }).notNull(),
    /** Exact document title. Plain text. */
    title: varchar("title", { length: 300 }).notNull(),
    writer: varchar("writer", { length: 120 }).notNull(),
    content: longtext("content").notNull(),
    createdAt: timestamp("created_at", { mode: "date", fsp: 0 })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("blog_posts_created_idx").on(table.createdAt, table.id)],
);

export const blogPostSources = mysqlTable("blog_post_sources", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  blogPostId: int("blog_post_id", { unsigned: true })
    .notNull()
    .references(() => blogPosts.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 300 }).notNull(),
  link: varchar("link", { length: 2048 }).notNull(),
  sortOrder: int("sort_order").notNull(),
});
