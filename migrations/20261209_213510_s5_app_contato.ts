import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_app_features_stage" AS ENUM('launched', 'building', 'planned');
  CREATE TYPE "public"."enum_app_features_attribute" AS ENUM('disciplina', 'forca', 'defesa', 'espirito', 'foco', 'agilidade', 'resistencia', 'inteligencia', 'carisma');
  CREATE TYPE "public"."enum_app_features_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__app_features_v_version_stage" AS ENUM('launched', 'building', 'planned');
  CREATE TYPE "public"."enum__app_features_v_version_attribute" AS ENUM('disciplina', 'forca', 'defesa', 'espirito', 'foco', 'agilidade', 'resistencia', 'inteligencia', 'carisma');
  CREATE TYPE "public"."enum__app_features_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_subscribers_lists" AS ENUM('newsletter', 'app');
  CREATE TYPE "public"."enum_subscribers_pending_lists" AS ENUM('newsletter', 'app');
  CREATE TYPE "public"."enum_contact_messages_subject" AS ENUM('duvida', 'app', 'parceria', 'imprensa', 'outro');
  ALTER TYPE "public"."enum_consent_records_purpose" ADD VALUE 'app';
  CREATE TABLE "app_features" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"description" varchar,
  	"stage" "enum_app_features_stage" DEFAULT 'launched',
  	"slug" varchar,
  	"attribute" "enum_app_features_attribute",
  	"home_highlight" boolean DEFAULT false,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_app_features_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_app_features_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_description" varchar,
  	"version_stage" "enum__app_features_v_version_stage" DEFAULT 'launched',
  	"version_slug" varchar,
  	"version_attribute" "enum__app_features_v_version_attribute",
  	"version_home_highlight" boolean DEFAULT false,
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__app_features_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "subscribers_lists" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_subscribers_lists",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "subscribers_pending_lists" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_subscribers_pending_lists",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contact_messages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"subject" "enum_contact_messages_subject" NOT NULL,
  	"message" varchar NOT NULL,
  	"handled" boolean DEFAULT false,
  	"ip_hash" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "app_page_screens" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"caption" varchar NOT NULL
  );
  
  CREATE TABLE "app_page_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "app_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"play_store_url" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "subscribers" ADD COLUMN "beta_tester" boolean DEFAULT false;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "app_features_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "contact_messages_id" integer;
  ALTER TABLE "_app_features_v" ADD CONSTRAINT "_app_features_v_parent_id_app_features_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."app_features"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subscribers_lists" ADD CONSTRAINT "subscribers_lists_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."subscribers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subscribers_pending_lists" ADD CONSTRAINT "subscribers_pending_lists_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."subscribers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "app_page_screens" ADD CONSTRAINT "app_page_screens_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "app_page_screens" ADD CONSTRAINT "app_page_screens_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."app_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "app_page_faq" ADD CONSTRAINT "app_page_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."app_page"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "app_features_slug_idx" ON "app_features" USING btree ("slug");
  CREATE INDEX "app_features_updated_at_idx" ON "app_features" USING btree ("updated_at");
  CREATE INDEX "app_features_created_at_idx" ON "app_features" USING btree ("created_at");
  CREATE INDEX "app_features__status_idx" ON "app_features" USING btree ("_status");
  CREATE INDEX "_app_features_v_parent_idx" ON "_app_features_v" USING btree ("parent_id");
  CREATE INDEX "_app_features_v_version_version_slug_idx" ON "_app_features_v" USING btree ("version_slug");
  CREATE INDEX "_app_features_v_version_version_updated_at_idx" ON "_app_features_v" USING btree ("version_updated_at");
  CREATE INDEX "_app_features_v_version_version_created_at_idx" ON "_app_features_v" USING btree ("version_created_at");
  CREATE INDEX "_app_features_v_version_version__status_idx" ON "_app_features_v" USING btree ("version__status");
  CREATE INDEX "_app_features_v_created_at_idx" ON "_app_features_v" USING btree ("created_at");
  CREATE INDEX "_app_features_v_updated_at_idx" ON "_app_features_v" USING btree ("updated_at");
  CREATE INDEX "_app_features_v_latest_idx" ON "_app_features_v" USING btree ("latest");
  CREATE INDEX "_app_features_v_autosave_idx" ON "_app_features_v" USING btree ("autosave");
  CREATE INDEX "subscribers_lists_order_idx" ON "subscribers_lists" USING btree ("order");
  CREATE INDEX "subscribers_lists_parent_idx" ON "subscribers_lists" USING btree ("parent_id");
  CREATE INDEX "subscribers_pending_lists_order_idx" ON "subscribers_pending_lists" USING btree ("order");
  CREATE INDEX "subscribers_pending_lists_parent_idx" ON "subscribers_pending_lists" USING btree ("parent_id");
  CREATE INDEX "contact_messages_email_idx" ON "contact_messages" USING btree ("email");
  CREATE INDEX "contact_messages_handled_idx" ON "contact_messages" USING btree ("handled");
  CREATE INDEX "contact_messages_ip_hash_idx" ON "contact_messages" USING btree ("ip_hash");
  CREATE INDEX "contact_messages_updated_at_idx" ON "contact_messages" USING btree ("updated_at");
  CREATE INDEX "contact_messages_created_at_idx" ON "contact_messages" USING btree ("created_at");
  CREATE INDEX "app_page_screens_order_idx" ON "app_page_screens" USING btree ("_order");
  CREATE INDEX "app_page_screens_parent_id_idx" ON "app_page_screens" USING btree ("_parent_id");
  CREATE INDEX "app_page_screens_image_idx" ON "app_page_screens" USING btree ("image_id");
  CREATE INDEX "app_page_faq_order_idx" ON "app_page_faq" USING btree ("_order");
  CREATE INDEX "app_page_faq_parent_id_idx" ON "app_page_faq" USING btree ("_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_app_features_fk" FOREIGN KEY ("app_features_id") REFERENCES "public"."app_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_contact_messages_fk" FOREIGN KEY ("contact_messages_id") REFERENCES "public"."contact_messages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_app_features_id_idx" ON "payload_locked_documents_rels" USING btree ("app_features_id");
  CREATE INDEX "payload_locked_documents_rels_contact_messages_id_idx" ON "payload_locked_documents_rels" USING btree ("contact_messages_id");`);

  // Listas (S5): quem já estava na newsletter continua nela. Confirmados entram na lista "newsletter";
  // pendentes esperam a confirmação dela.
  await db.execute(sql`
  INSERT INTO "subscribers_lists" ("order", "parent_id", "value")
    SELECT 1, "id", 'newsletter' FROM "subscribers" WHERE "status" = 'confirmado';
  INSERT INTO "subscribers_pending_lists" ("order", "parent_id", "value")
    SELECT 1, "id", 'newsletter' FROM "subscribers" WHERE "status" = 'pendente';`);
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "app_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_app_features_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subscribers_lists" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subscribers_pending_lists" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contact_messages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "app_page_screens" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "app_page_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "app_page" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "app_features" CASCADE;
  DROP TABLE "_app_features_v" CASCADE;
  DROP TABLE "subscribers_lists" CASCADE;
  DROP TABLE "subscribers_pending_lists" CASCADE;
  DROP TABLE "contact_messages" CASCADE;
  DROP TABLE "app_page_screens" CASCADE;
  DROP TABLE "app_page_faq" CASCADE;
  DROP TABLE "app_page" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_app_features_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_contact_messages_fk";
  
  ALTER TABLE "consent_records" ALTER COLUMN "purpose" SET DATA TYPE text;
  DROP TYPE "public"."enum_consent_records_purpose";
  CREATE TYPE "public"."enum_consent_records_purpose" AS ENUM('newsletter');
  ALTER TABLE "consent_records" ALTER COLUMN "purpose" SET DATA TYPE "public"."enum_consent_records_purpose" USING "purpose"::"public"."enum_consent_records_purpose";
  DROP INDEX "payload_locked_documents_rels_app_features_id_idx";
  DROP INDEX "payload_locked_documents_rels_contact_messages_id_idx";
  ALTER TABLE "subscribers" DROP COLUMN "beta_tester";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "app_features_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "contact_messages_id";
  DROP TYPE "public"."enum_app_features_stage";
  DROP TYPE "public"."enum_app_features_attribute";
  DROP TYPE "public"."enum_app_features_status";
  DROP TYPE "public"."enum__app_features_v_version_stage";
  DROP TYPE "public"."enum__app_features_v_version_attribute";
  DROP TYPE "public"."enum__app_features_v_version_status";
  DROP TYPE "public"."enum_subscribers_lists";
  DROP TYPE "public"."enum_subscribers_pending_lists";
  DROP TYPE "public"."enum_contact_messages_subject";`);
}
