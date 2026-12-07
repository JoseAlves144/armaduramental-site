import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_books_attribute" AS ENUM('disciplina', 'forca', 'defesa', 'espirito', 'foco', 'agilidade', 'resistencia', 'inteligencia', 'carisma');
  CREATE TYPE "public"."enum_books_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__books_v_version_attribute" AS ENUM('disciplina', 'forca', 'defesa', 'espirito', 'foco', 'agilidade', 'resistencia', 'inteligencia', 'carisma');
  CREATE TYPE "public"."enum__books_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "books_key_lessons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "books" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"author" varchar,
  	"year" numeric,
  	"br_publisher" varchar,
  	"theme" varchar,
  	"audience" varchar,
  	"summary" varchar,
  	"caveats" varchar,
  	"personal_rating" numeric,
  	"personal_note" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"slug" varchar,
  	"attribute" "enum_books_attribute",
  	"featured" boolean DEFAULT true,
  	"order" numeric DEFAULT 0,
  	"cover_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_books_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_books_v_version_key_lessons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_books_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_author" varchar,
  	"version_year" numeric,
  	"version_br_publisher" varchar,
  	"version_theme" varchar,
  	"version_audience" varchar,
  	"version_summary" varchar,
  	"version_caveats" varchar,
  	"version_personal_rating" numeric,
  	"version_personal_note" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_slug" varchar,
  	"version_attribute" "enum__books_v_version_attribute",
  	"version_featured" boolean DEFAULT true,
  	"version_order" numeric DEFAULT 0,
  	"version_cover_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__books_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  ALTER TABLE "articles_rels" ADD COLUMN "books_id" integer;
  ALTER TABLE "_articles_v_rels" ADD COLUMN "books_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "books_id" integer;
  ALTER TABLE "books_key_lessons" ADD CONSTRAINT "books_key_lessons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."books"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "books" ADD CONSTRAINT "books_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_books_v_version_key_lessons" ADD CONSTRAINT "_books_v_version_key_lessons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_books_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_books_v" ADD CONSTRAINT "_books_v_parent_id_books_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."books"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_books_v" ADD CONSTRAINT "_books_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "books_key_lessons_order_idx" ON "books_key_lessons" USING btree ("_order");
  CREATE INDEX "books_key_lessons_parent_id_idx" ON "books_key_lessons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "books_slug_idx" ON "books" USING btree ("slug");
  CREATE INDEX "books_cover_idx" ON "books" USING btree ("cover_id");
  CREATE INDEX "books_updated_at_idx" ON "books" USING btree ("updated_at");
  CREATE INDEX "books_created_at_idx" ON "books" USING btree ("created_at");
  CREATE INDEX "books__status_idx" ON "books" USING btree ("_status");
  CREATE INDEX "_books_v_version_key_lessons_order_idx" ON "_books_v_version_key_lessons" USING btree ("_order");
  CREATE INDEX "_books_v_version_key_lessons_parent_id_idx" ON "_books_v_version_key_lessons" USING btree ("_parent_id");
  CREATE INDEX "_books_v_parent_idx" ON "_books_v" USING btree ("parent_id");
  CREATE INDEX "_books_v_version_version_slug_idx" ON "_books_v" USING btree ("version_slug");
  CREATE INDEX "_books_v_version_version_cover_idx" ON "_books_v" USING btree ("version_cover_id");
  CREATE INDEX "_books_v_version_version_updated_at_idx" ON "_books_v" USING btree ("version_updated_at");
  CREATE INDEX "_books_v_version_version_created_at_idx" ON "_books_v" USING btree ("version_created_at");
  CREATE INDEX "_books_v_version_version__status_idx" ON "_books_v" USING btree ("version__status");
  CREATE INDEX "_books_v_created_at_idx" ON "_books_v" USING btree ("created_at");
  CREATE INDEX "_books_v_updated_at_idx" ON "_books_v" USING btree ("updated_at");
  CREATE INDEX "_books_v_latest_idx" ON "_books_v" USING btree ("latest");
  CREATE INDEX "_books_v_autosave_idx" ON "_books_v" USING btree ("autosave");
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_books_fk" FOREIGN KEY ("books_id") REFERENCES "public"."books"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_books_fk" FOREIGN KEY ("books_id") REFERENCES "public"."books"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_books_fk" FOREIGN KEY ("books_id") REFERENCES "public"."books"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "articles_rels_books_id_idx" ON "articles_rels" USING btree ("books_id");
  CREATE INDEX "_articles_v_rels_books_id_idx" ON "_articles_v_rels" USING btree ("books_id");
  CREATE INDEX "payload_locked_documents_rels_books_id_idx" ON "payload_locked_documents_rels" USING btree ("books_id");`);
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "books_key_lessons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "books" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_books_v_version_key_lessons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_books_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "books_key_lessons" CASCADE;
  DROP TABLE "books" CASCADE;
  DROP TABLE "_books_v_version_key_lessons" CASCADE;
  DROP TABLE "_books_v" CASCADE;
  ALTER TABLE "articles_rels" DROP CONSTRAINT "articles_rels_books_fk";
  
  ALTER TABLE "_articles_v_rels" DROP CONSTRAINT "_articles_v_rels_books_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_books_fk";
  
  DROP INDEX "articles_rels_books_id_idx";
  DROP INDEX "_articles_v_rels_books_id_idx";
  DROP INDEX "payload_locked_documents_rels_books_id_idx";
  ALTER TABLE "articles_rels" DROP COLUMN "books_id";
  ALTER TABLE "_articles_v_rels" DROP COLUMN "books_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "books_id";
  DROP TYPE "public"."enum_books_attribute";
  DROP TYPE "public"."enum_books_status";
  DROP TYPE "public"."enum__books_v_version_attribute";
  DROP TYPE "public"."enum__books_v_version_status";`);
}
