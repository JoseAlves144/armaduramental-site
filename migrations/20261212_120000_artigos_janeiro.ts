import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";
import { januaryArticles } from "../content/articles";
import { seedNewArticles } from "../scripts/seed-content";

/**
 * Migração de DADOS (escrita à mão): rodada de conteúdo de janeiro — 4 artigos como RASCUNHO, para o autor
 * revisar e publicar no painel. Só cria o que falta; artigos existentes nunca são alterados.
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await seedNewArticles(payload, januaryArticles, { req, log: (message) => payload.logger.info(message) });
}

/** Conteúdo editorial não é desfeito automaticamente: apagar artigos é decisão do painel. */
export async function down(_args: MigrateDownArgs): Promise<void> {}
