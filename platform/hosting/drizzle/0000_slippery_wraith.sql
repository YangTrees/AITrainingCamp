CREATE TABLE `ai_jobs` (
	`id` text PRIMARY KEY NOT NULL,
	`owner` text NOT NULL,
	`request_id` text NOT NULL,
	`payload_hash` text NOT NULL,
	`capability` text NOT NULL,
	`created_ms` integer NOT NULL,
	`state` text NOT NULL,
	`data` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `ai_jobs_request` ON `ai_jobs` (`owner`,`request_id`);--> statement-breakpoint
CREATE INDEX `ai_jobs_owner_time` ON `ai_jobs` (`owner`,`created_ms`);