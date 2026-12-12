import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { pt } from "@payloadcms/translations/languages/pt";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildConfig } from "payload";
import sharp from "sharp";
import { AppFeatures } from "./cms/collections/AppFeatures";
import { Articles } from "./cms/collections/Articles";
import { Authors } from "./cms/collections/Authors";
import { Books } from "./cms/collections/Books";
import { NewsletterEditions } from "./cms/collections/NewsletterEditions";
import { Categories } from "./cms/collections/Categories";
import { ConsentRecords } from "./cms/collections/ConsentRecords";
import { ContactMessages } from "./cms/collections/ContactMessages";
import { Media } from "./cms/collections/Media";
import { Redirects } from "./cms/collections/Redirects";
import { Subscribers } from "./cms/collections/Subscribers";
import { Tags } from "./cms/collections/Tags";
import { Users } from "./cms/collections/Users";
import { AppPage } from "./cms/globals/AppPage";
import { resolveDatabaseUrl, resolvePayloadSecret } from "./lib/cms/env";
import { migrations } from "./migrations";

const dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Payload CMS (decisão D2): painel em /admin, dados no Postgres (local: `npm run db`; Vercel: Neon).
 * Esquema do banco muda só por migração (`npm run payload migrate:create`), nunca por "push" automático:
 * assim o banco local, o do CI e o da produção ficam sempre iguais.
 */
export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  secret: resolvePayloadSecret(process.env),
  admin: {
    user: Users.slug,
    importMap: { baseDir: dirname },
    meta: { titleSuffix: " — Painel Armadura Mental", robots: "noindex, nofollow" },
    dateFormat: "dd/MM/yyyy HH:mm",
  },
  i18n: { supportedLanguages: { pt }, fallbackLanguage: "pt" },
  collections: [
    Articles,
    Books,
    NewsletterEditions,
    AppFeatures,
    Categories,
    Tags,
    Authors,
    Media,
    Redirects,
    Subscribers,
    ConsentRecords,
    ContactMessages,
    Users,
  ],
  globals: [AppPage],
  editor: lexicalEditor(),
  db: postgresAdapter({
    pool: { connectionString: resolveDatabaseUrl(process.env) },
    push: false,
    migrationDir: path.resolve(dirname, "migrations"),
    prodMigrations: migrations,
  }),
  graphQL: { disable: true }, // o site usa a API local; GraphQL só aumentaria a superfície de ataque
  sharp,
  telemetry: false,
  typescript: { outputFile: path.resolve(dirname, "types/payload-types.ts") },
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      alwaysInsertFields: true,
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
});
