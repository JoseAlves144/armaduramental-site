import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";
import { seedAppContent } from "../scripts/seed-content";

/**
 * Migração de DADOS (escrita à mão): cria os recursos do app como RASCUNHO e as perguntas frequentes, no deploy
 * da Vercel. O autor revisa no painel e publica. Só cria o que não existe (nunca sobrescreve o painel).
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await seedAppContent(payload, { publish: false, req, log: (message) => payload.logger.info(message) });
}

/** Conteúdo editorial não é desfeito automaticamente: apagar recursos é decisão do painel. */
export async function down(_args: MigrateDownArgs): Promise<void> {}
