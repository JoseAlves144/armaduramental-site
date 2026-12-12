import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_newsletter_editions_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__newsletter_editions_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "newsletter_editions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" numeric,
  	"sent_at" timestamp(3) with time zone,
  	"title" varchar,
  	"excerpt" varchar,
  	"body" jsonb,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_newsletter_editions_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_newsletter_editions_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_number" numeric,
  	"version_sent_at" timestamp(3) with time zone,
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_body" jsonb,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__newsletter_editions_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "newsletter_editions_id" integer;
  ALTER TABLE "_newsletter_editions_v" ADD CONSTRAINT "_newsletter_editions_v_parent_id_newsletter_editions_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."newsletter_editions"("id") ON DELETE set null ON UPDATE no action;
  CREATE UNIQUE INDEX "newsletter_editions_number_idx" ON "newsletter_editions" USING btree ("number");
  CREATE UNIQUE INDEX "newsletter_editions_slug_idx" ON "newsletter_editions" USING btree ("slug");
  CREATE INDEX "newsletter_editions_updated_at_idx" ON "newsletter_editions" USING btree ("updated_at");
  CREATE INDEX "newsletter_editions_created_at_idx" ON "newsletter_editions" USING btree ("created_at");
  CREATE INDEX "newsletter_editions__status_idx" ON "newsletter_editions" USING btree ("_status");
  CREATE INDEX "_newsletter_editions_v_parent_idx" ON "_newsletter_editions_v" USING btree ("parent_id");
  CREATE INDEX "_newsletter_editions_v_version_version_number_idx" ON "_newsletter_editions_v" USING btree ("version_number");
  CREATE INDEX "_newsletter_editions_v_version_version_slug_idx" ON "_newsletter_editions_v" USING btree ("version_slug");
  CREATE INDEX "_newsletter_editions_v_version_version_updated_at_idx" ON "_newsletter_editions_v" USING btree ("version_updated_at");
  CREATE INDEX "_newsletter_editions_v_version_version_created_at_idx" ON "_newsletter_editions_v" USING btree ("version_created_at");
  CREATE INDEX "_newsletter_editions_v_version_version__status_idx" ON "_newsletter_editions_v" USING btree ("version__status");
  CREATE INDEX "_newsletter_editions_v_created_at_idx" ON "_newsletter_editions_v" USING btree ("created_at");
  CREATE INDEX "_newsletter_editions_v_updated_at_idx" ON "_newsletter_editions_v" USING btree ("updated_at");
  CREATE INDEX "_newsletter_editions_v_latest_idx" ON "_newsletter_editions_v" USING btree ("latest");
  CREATE INDEX "_newsletter_editions_v_autosave_idx" ON "_newsletter_editions_v" USING btree ("autosave");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_newsletter_editions_fk" FOREIGN KEY ("newsletter_editions_id") REFERENCES "public"."newsletter_editions"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_newsletter_editions_id_idx" ON "payload_locked_documents_rels" USING btree ("newsletter_editions_id");`);
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "newsletter_editions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_newsletter_editions_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "newsletter_editions" CASCADE;
  DROP TABLE "_newsletter_editions_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_newsletter_editions_fk";
  
  DROP INDEX "payload_locked_documents_rels_newsletter_editions_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "newsletter_editions_id";
  DROP TYPE "public"."enum_newsletter_editions_status";
  DROP TYPE "public"."enum__newsletter_editions_v_version_status";`);
}
