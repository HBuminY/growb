-- Drizzle Kit has no FULLTEXT builder. ngram token size stays at the server default (2).
ALTER TABLE `blog_posts` ADD FULLTEXT INDEX `blog_posts_search_ft` (`header`, `title`, `writer`, `content`) WITH PARSER ngram;
