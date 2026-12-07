import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";
import { seedBookContent } from "../scripts/seed-content";

/**
 * Migração de DADOS (escrita à mão): cria os 6 livros iniciais da Biblioteca como RASCUNHO, no deploy da Vercel.
 * O autor revisa no painel, dá a nota pessoal e publica. Só cria o que não existe (nunca sobrescreve o painel).
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await seedBookContent(payload, { publish: false, req, log: (message) => payload.logger.info(message) });
}

/** Conteúdo editorial não é desfeito automaticamente: apagar livros é decisão do painel. */
export async function down(_args: MigrateDownArgs): Promise<void> {}
