import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";

/** Itens do roadmap entregues no app 1.2 (E18 e E22): passam de "Próximo" para "Lançado". */
const LAUNCHED_SLUGS = ["ordenar-missoes", "tema-claro", "atalhos"];

/**
 * Migração de DADOS (escrita à mão): muda só a situação para "Lançado" e publica. Nome e descrição editados no
 * painel são mantidos. Itens que não existirem são ignorados (o seed local já os cria como lançados).
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const slug of LAUNCHED_SLUGS) {
    const found = await payload.find({
      collection: "app-features",
      where: { slug: { equals: slug } },
      limit: 1,
      draft: true,
      req,
    });
    const existing = found.docs[0];
    if (!existing) {
      payload.logger.info(`Roadmap: ${slug} não existe (ignorado)`);
      continue;
    }
    await payload.update({
      collection: "app-features",
      id: existing.id,
      data: { stage: "launched", _status: "published" },
      req,
    });
    payload.logger.info(`Roadmap: ${slug} agora é Lançado`);
  }
}

/** Mudança editorial: voltar a situação é decisão do painel. */
export async function down(_args: MigrateDownArgs): Promise<void> {}
