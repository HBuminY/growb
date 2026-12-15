CREATE TABLE `blog_post_sources` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`blog_post_id` int unsigned NOT NULL,
	`name` varchar(300) NOT NULL,
	`link` varchar(2048) NOT NULL,
	`sort_order` int NOT NULL,
	CONSTRAINT `blog_post_sources_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `blog_posts` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`slug` varchar(191) NOT NULL,
	`header` varchar(300) NOT NULL,
	`title` varchar(300) NOT NULL,
	`writer` varchar(120) NOT NULL,
	`content` longtext NOT NULL,
	`created_at` timestamp(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
	CONSTRAINT `blog_posts_id` PRIMARY KEY(`id`),
	CONSTRAINT `blog_posts_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
ALTER TABLE `blog_post_sources` ADD CONSTRAINT `blog_post_sources_blog_post_id_blog_posts_id_fk` FOREIGN KEY (`blog_post_id`) REFERENCES `blog_posts`(`id`) ON DELETE cascade ON UPDATE no action;