import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";
import { letters } from "../content/letters";
import { seedLetterEditions } from "../scripts/seed-content";

/**
 * Migração de DADOS (escrita à mão): cartas de domingo nº 5 a 8 no arquivo do site, como RASCUNHO.
 * O autor publica cada uma depois do envio. Só cria o que falta; nada existente é alterado.
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const batch = letters.filter((letter) => letter.number >= 5 && letter.number <= 8);
  await seedLetterEditions(payload, batch, { req, log: (message) => payload.logger.info(message) });
}

/** Conteúdo editorial não é desfeito automaticamente: apagar edições é decisão do painel. */
export async function down(_args: MigrateDownArgs): Promise<void> {}
