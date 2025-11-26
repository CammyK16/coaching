CREATE TABLE `discussions` (
	`discussionID` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`uid` text NOT NULL,
	`sighting_id` integer NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`text` text,
	FOREIGN KEY (`uid`) REFERENCES `users`(`uid`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`sighting_id`) REFERENCES `sightings`(`sighting_id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `sightings` (
	`sighting_id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`shape` text NOT NULL,
	`country` text,
	`state` text,
	`city` text,
	`date` text,
	`time` text,
	`duration` text,
	`description` text,
	`image` text DEFAULT 'default',
	`likes` integer,
	`dislikes` integer
);
--> statement-breakpoint
CREATE TABLE `users` (
	`uid` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`name` text NOT NULL,
	`password` text NOT NULL,
	`profile_picture` text,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`facebook` text,
	`instagram` text,
	`x` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);