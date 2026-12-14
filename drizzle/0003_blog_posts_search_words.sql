-- The ngram parser treats the stopword "a" as a break, so words such as "harita" never match.
-- This index matches whole words and prefixes. Token length follows innodb_ft_min_token_size.
ALTER TABLE `blog_posts` DROP INDEX `blog_posts_search_ft`;
--> statement-breakpoint
ALTER TABLE `blog_posts` ADD FULLTEXT INDEX `blog_posts_search_ft` (`header`, `title`, `writer`, `content`);
