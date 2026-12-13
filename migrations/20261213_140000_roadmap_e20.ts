import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";

import { seedAppFeatures } from "../content/app";

/** Item do roadmap entregue no app 1.2 (E20): campanhas e missões épicas, já como "Lançado". */
const SLUG = "campanhas-epicas";

/**
 * Migração de DADOS (escrita à mão): cria o item publicado se ainda não existir. Se já existir (seed local ou
 * criado no painel), só marca como "Lançado" e publica, mantendo nome e descrição editados.
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const feature = seedAppFeatures.find((f) => f.slug === SLUG);
  if (!feature) throw new Error(`Roadmap: ${SLUG} não está em content/app.ts`);
  const found = await payload.find({
    collection: "app-features",
    where: { slug: { equals: SLUG } },
    limit: 1,
    draft: true,
    req,
  });
  const existing = found.docs[0];
  if (existing) {
    await payload.update({
      collection: "app-features",
      id: existing.id,
      data: { stage: "launched", _status: "published" },
      req,
    });
    payload.logger.info(`Roadmap: ${SLUG} agora é Lançado`);
    return;
  }
  await payload.create({ collection: "app-features", data: { ...feature, _status: "published" }, req });
  payload.logger.info(`Roadmap: ${SLUG} criado como Lançado`);
}

/** Mudança editorial: remover o item é decisão do painel. */
export async function down(_args: MigrateDownArgs): Promise<void> {}
