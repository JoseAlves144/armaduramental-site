/**
 * Carga inicial do CMS: categorias, tags, um autor provisório, os artigos da pauta (S-23), os livros (S4) e a página do app (S5).
 * Idempotente: atualiza pelo slug, então pode rodar de novo sem duplicar (lógica em seed-content.ts).
 *
 *   npm run seed            → artigos como RASCUNHO (para revisar no painel antes de publicar)
 *   npm run seed:publicado  → artigos publicados (computador e CI, para ver o blog funcionando)
 *
 * Na produção não precisa rodar: as migrações de conteúdo (20261206, 20261207 e 20261209_app_inicial) gravam no deploy.
 * Não cria contas: a primeira pessoa da equipe se cadastra em /admin.
 */
import config from "@payload-config";
import { getPayload } from "payload";
import { describeDatabaseTarget } from "@/lib/cms/env";
import { seedAppContent, seedBookContent, seedContent, seedExampleEdition } from "./seed-content";

console.log(`Gravando no ${describeDatabaseTarget(process.env.DATABASE_URL)}…`);
const payload = await getPayload({ config });
const publish = process.env.SEED_PUBLICAR === "1";
await seedContent(payload, { publish });
await seedBookContent(payload, { publish });
await seedAppContent(payload, { publish });
// Carta de exemplo: nunca na produção (lá as edições são as cartas reais). Local = sem DATABASE_URL ou localhost (CI).
const url = process.env.DATABASE_URL;
if (!url || ["localhost", "127.0.0.1"].includes(new URL(url).hostname)) await seedExampleEdition(payload, {});
else console.log("Carta de exemplo pulada: banco remoto.");
process.exit(0);
