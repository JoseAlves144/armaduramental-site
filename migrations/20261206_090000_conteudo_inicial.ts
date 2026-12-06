import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";
import { seedContent } from "../scripts/seed-content";

/**
 * Migração de DADOS (escrita à mão, não gerada): grava o conteúdo inicial publicado — os 3 artigos da pauta,
 * categorias, tags e o autor provisório. Roda uma única vez em cada banco (o Payload registra as migrações
 * aplicadas), no deploy da Vercel, sem ninguém precisar manusear a URL do Neon. Idempotente pelo slug: em
 * bancos que já têm o conteúdo (computador, CI), só atualiza.
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await seedContent(payload, { publish: true, req, log: (message) => payload.logger.info(message) });
}

/** Conteúdo editorial não é desfeito automaticamente: apagar artigos é decisão do painel. */
export async function down(_args: MigrateDownArgs): Promise<void> {}
