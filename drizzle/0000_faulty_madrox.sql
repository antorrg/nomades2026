CREATE TYPE "public"."role" AS ENUM('DUENO', 'ADMIN', 'EMPLEADO', 'USUARIO');--> statement-breakpoint
CREATE TYPE "public"."type" AS ENUM('facebook', 'instagram', 'youtube');--> statement-breakpoint
CREATE TABLE "about" (
	"id" uuid PRIMARY KEY NOT NULL,
	"picture" varchar(120),
	"title" varchar(80),
	"text" varchar(240),
	"show_img" boolean DEFAULT true NOT NULL,
	"enabled" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "home" (
	"id" uuid PRIMARY KEY NOT NULL,
	"picture" varchar(120),
	"title" varchar(80),
	"info_header" varchar(120),
	"description" varchar(240),
	"enabled" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "image" (
	"id" uuid PRIMARY KEY NOT NULL,
	"image_url" varchar(120),
	CONSTRAINT "image_image_url_unique" UNIQUE("image_url")
);
--> statement-breakpoint
CREATE TABLE "item" (
	"iten_id" uuid PRIMARY KEY NOT NULL,
	"product_id" uuid NOT NULL,
	"picture" varchar(120),
	"text" varchar(120),
	"enabled" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "log" (
	"log_id" uuid PRIMARY KEY NOT NULL,
	"level_name" varchar(120),
	"level_code" integer,
	"message" varchar(120),
	"type" varchar(80),
	"stack" varchar(240),
	"varchar" varchar(240)[],
	"pid" integer,
	"time" integer,
	"hostname" varchar(80),
	"keep" boolean DEFAULT false,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "media" (
	"id" uuid PRIMARY KEY NOT NULL,
	"type" "type" NOT NULL,
	"url" varchar(120) NOT NULL,
	"title" varchar(80),
	"text" varchar(120),
	"enabled" boolean DEFAULT true NOT NULL,
	CONSTRAINT "media_url_unique" UNIQUE("url")
);
--> statement-breakpoint
CREATE TABLE "product" (
	"product_id" uuid PRIMARY KEY NOT NULL,
	"picture" varchar(120),
	"title" varchar(80),
	"info_header" varchar(120),
	"info_body" varchar(240),
	"enabled" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user" (
	"user_id" uuid PRIMARY KEY NOT NULL,
	"email" varchar(80) NOT NULL,
	"password" varchar(120) NOT NULL,
	"nickname" varchar(80),
	"name" varchar(120),
	"picture" varchar(120),
	"role" "role" DEFAULT 'USUARIO' NOT NULL,
	"enabled" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone,
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "work" (
	"id" uuid PRIMARY KEY NOT NULL,
	"picture" varchar(120),
	"title" varchar(80),
	"text" varchar(240),
	"enabled" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
ALTER TABLE "item" ADD CONSTRAINT "item_product_id_product_product_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."product"("product_id") ON DELETE no action ON UPDATE no action;