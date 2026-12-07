/**
 * Carga inicial do CMS: categorias, tags, um autor provisório, os artigos da pauta (S-23) e os livros (S4).
 * Idempotente: atualiza pelo slug, então pode rodar de novo sem duplicar (lógica em seed-content.ts).
 *
 *   npm run seed            → artigos como RASCUNHO (para revisar no painel antes de publicar)
 *   npm run seed:publicado  → artigos publicados (computador e CI, para ver o blog funcionando)
 *
 * Na produção não precisa rodar: as migrações 20261206_conteudo_inicial e 20261207_livros_iniciais gravam no deploy.
 * Não cria contas: a primeira pessoa da equipe se cadastra em /admin.
 */
import config from "@payload-config";
import { getPayload } from "payload";
import { describeDatabaseTarget } from "@/lib/cms/env";
import { seedBookContent, seedContent } from "./seed-content";

console.log(`Gravando no ${describeDatabaseTarget(process.env.DATABASE_URL)}…`);
const payload = await getPayload({ config });
const publish = process.env.SEED_PUBLICAR === "1";
await seedContent(payload, { publish });
await seedBookContent(payload, { publish });
process.exit(0);
