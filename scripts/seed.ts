/**
 * Carga inicial do CMS: categorias, tags, um autor provisório e os artigos da pauta (S-23).
 * Idempotente: atualiza pelo slug, então pode rodar de novo sem duplicar.
 *
 *   npm run seed            → artigos como RASCUNHO (para revisar no painel antes de publicar)
 *   npm run seed:publicado  → artigos publicados (computador e CI, para ver o blog funcionando)
 *
 * Não cria contas: a primeira pessoa da equipe se cadastra em /admin.
 */
import config from "@payload-config";
import { getPayload } from "payload";
import { seedArticles } from "@/content/articles";
import { seedCategories, seedTags } from "@/content/taxonomy";
import { describeDatabaseTarget } from "@/lib/cms/env";

const publish = process.env.SEED_PUBLICAR === "1";
console.log(`Gravando no ${describeDatabaseTarget(process.env.DATABASE_URL)}…`);
const payload = await getPayload({ config });

async function upsert<T extends Record<string, unknown>>(
  collection: "categories" | "tags" | "authors",
  data: T & { slug: string },
) {
  const found = await payload.find({ collection, where: { slug: { equals: data.slug } }, limit: 1 });
  const existing = found.docs[0];
  return existing
    ? payload.update({ collection, id: existing.id, data: data as never })
    : payload.create({ collection, data: data as never });
}

const categories = new Map<string, number>();
for (const [order, category] of seedCategories.entries()) {
  const doc = await upsert("categories", { ...category, order });
  categories.set(category.slug, doc.id as number);
}

const tags = new Map<string, number>();
for (const tag of seedTags) tags.set(tag.slug, (await upsert("tags", tag)).id as number);

// Autor provisório: troque pelo seu nome real no painel (decisão D7). O slug fica.
const author = await upsert("authors", {
  slug: "armadura-mental",
  name: "Armadura Mental",
  role: "Autor provisório — trocar pelo nome real no painel",
});

for (const article of seedArticles) {
  const data = {
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt,
    body: article.body,
    faq: article.faq,
    references: article.references,
    seo: { ...article.seo, noindex: false },
    category: categories.get(article.category),
    tags: article.tags.map((slug) => tags.get(slug)).filter((id): id is number => id !== undefined),
    author: author.id,
    publishedAt: article.publishedAt,
    coverMotif: article.coverMotif,
    _status: publish ? ("published" as const) : ("draft" as const),
  };
  const found = await payload.find({
    collection: "articles",
    where: { slug: { equals: article.slug } },
    limit: 1,
    draft: true,
  });
  const existing = found.docs[0];
  if (existing) await payload.update({ collection: "articles", id: existing.id, data: data as never, draft: !publish });
  else await payload.create({ collection: "articles", data: data as never, draft: !publish });
  console.log(`${publish ? "Publicado" : "Rascunho"}: ${article.title}`);
}

console.log(`Pronto: ${seedCategories.length} categorias, ${seedTags.length} tags, ${seedArticles.length} artigos.`);
process.exit(0);
