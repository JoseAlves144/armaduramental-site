import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_articles_references" ADD VALUE 'E11' BEFORE 'E8';
  ALTER TYPE "public"."enum__articles_v_version_references" ADD VALUE 'E11' BEFORE 'E8';`);
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "articles_references" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_articles_references";
  CREATE TYPE "public"."enum_articles_references" AS ENUM('E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9', 'E10');
  ALTER TABLE "articles_references" ALTER COLUMN "value" SET DATA TYPE "public"."enum_articles_references" USING "value"::"public"."enum_articles_references";
  ALTER TABLE "_articles_v_version_references" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum__articles_v_version_references";
  CREATE TYPE "public"."enum__articles_v_version_references" AS ENUM('E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9', 'E10');
  ALTER TABLE "_articles_v_version_references" ALTER COLUMN "value" SET DATA TYPE "public"."enum__articles_v_version_references" USING "value"::"public"."enum__articles_v_version_references";`);
}
