import { cacheLife, cacheTag } from "next/cache";
import {
  articleHref,
  type Article,
  type ArticleSummary,
  type CategoryDetail,
  type Tag,
} from "@/features/blog/domain/article";
import type { ArticleRepository, DraftArticleReader } from "@/features/blog/domain/repository";
import type * as Cms from "@/types/payload-types";
import { toArticle, toCategory, toSummary, toTag } from "./blog-mappers";
import { payloadClient } from "./client";

/**
 * Adaptador do blog sobre o Payload. Cada leitura pública é cacheada com a etiqueta "articles" e perfil "max":
 * o site é gerado no build e só é refeito quando o painel salva algo (cms/hooks/revalidate.ts).
 * Volume pequeno (um artigo por semana): buscar tudo e filtrar no domínio é mais simples e igualmente rápido.
 */
const PUBLISHED = { _status: { equals: "published" } } as const;

async function publishedDocs(): Promise<Cms.Article[]> {
  const payload = await payloadClient();
  const result = await payload.find({
    collection: "articles",
    where: PUBLISHED,
    sort: "-publishedAt",
    depth: 1,
    limit: 0, // sem limite: o blog inteiro (ver comentário do módulo)
    pagination: false,
    overrideAccess: false,
  });
  return result.docs;
}

function hrefMap(docs: Cms.Article[]): Map<number, string> {
  const map = new Map<number, string>();
  for (const doc of docs) {
    const summary = toSummary(doc);
    if (summary) map.set(doc.id, articleHref(summary));
  }
  return map;
}

async function listArticles(): Promise<ArticleSummary[]> {
  "use cache";
  cacheTag("articles");
  cacheLife("max");
  return (await publishedDocs()).map(toSummary).filter((a): a is ArticleSummary => a !== null);
}

async function listCategories(): Promise<CategoryDetail[]> {
  "use cache";
  cacheTag("articles");
  cacheLife("max");
  const payload = await payloadClient();
  const [categories, articles] = await Promise.all([
    payload.find({ collection: "categories", sort: "order", limit: 0, pagination: false, overrideAccess: false }),
    listArticles(),
  ]);
  return categories.docs.map((category) =>
    toCategory(category, articles.filter((article) => article.category.slug === category.slug).length),
  );
}

async function listTags(): Promise<Tag[]> {
  "use cache";
  cacheTag("articles");
  cacheLife("max");
  const payload = await payloadClient();
  const tags = await payload.find({
    collection: "tags",
    sort: "name",
    limit: 0,
    pagination: false,
    overrideAccess: false,
  });
  return tags.docs.map(toTag);
}

async function getArticle(categorySlug: string, slug: string): Promise<Article | null> {
  "use cache";
  cacheTag("articles");
  cacheLife("max");
  const docs = await publishedDocs();
  const doc = docs.find((d) => d.slug === slug);
  const article = doc ? toArticle(doc, hrefMap(docs)) : null;
  // A categoria faz parte da URL: endereço com categoria errada é 404 (evita conteúdo duplicado).
  return article && article.category.slug === categorySlug ? article : null;
}

export const payloadArticleRepository: ArticleRepository = { listArticles, listCategories, listTags, getArticle };

/**
 * Prévia de rascunho: sem cache e só depois de a rota confirmar que quem pede está logado no painel.
 */
export const payloadDraftReader: DraftArticleReader = {
  async getDraft(id) {
    const payload = await payloadClient();
    const numericId = Number(id);
    if (!Number.isInteger(numericId)) return null;
    const [doc, published] = await Promise.all([
      payload.findByID({ collection: "articles", id: numericId, draft: true, depth: 1, disableErrors: true }),
      publishedDocs(),
    ]);
    return doc ? toArticle(doc, hrefMap(published)) : null;
  },
};
