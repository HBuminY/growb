-- Drizzle Kit has no FULLTEXT builder. Hostinger does not load the ngram parser.
ALTER TABLE `blog_posts` ADD FULLTEXT INDEX `blog_posts_search_ft` (`header`, `title`, `writer`, `content`);
