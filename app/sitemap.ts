import type { MetadataRoute } from "next";
import { articleHref, categoryHref, isCategoryIndexable, MIN_ARTICLES_TO_INDEX_TAG } from "@/features/blog";
import { bookHref } from "@/features/books";
import { EDITIONS_PATH, editionHref } from "@/features/newsletter";
import { TOOLS, toolHref } from "@/features/tools";
import { site } from "@/lib/site/config";
import { isLiveRoute } from "@/lib/site/routes";
import { repositories } from "@/services";

/**
 * Sitemap (doc 06): só páginas indexáveis. Antes do lançamento, só a página inicial (o resto é 404 na produção).
 * Regenerado junto com o blog: usa os mesmos dados cacheados com a etiqueta "articles".
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = (path: string) => new URL(path, site.url).toString();
  if (!site.showFullSite) return [{ url: url("/"), changeFrequency: "weekly", priority: 1 }];

  const [articles, categories, tags, books, editions] = await Promise.all([
    repositories.articles.listArticles(),
    repositories.articles.listCategories(),
    repositories.articles.listTags(),
    // A Biblioteca entra no sitemap junto com o menu (quando /biblioteca estiver em LIVE_ROUTES).
    isLiveRoute("/biblioteca") ? repositories.books.listBooks() : Promise.resolve([]),
    repositories.editions.listEditions(),
  ]);
  const newest = articles[0]?.publishedAt;

  return [
    { url: url("/"), lastModified: newest, changeFrequency: "weekly", priority: 1 },
    { url: url("/blog"), lastModified: newest, changeFrequency: "weekly", priority: 0.9 },
    { url: url("/comece"), lastModified: newest, changeFrequency: "weekly", priority: 0.9 },
    { url: url("/sobre"), changeFrequency: "monthly", priority: 0.6 },
    { url: url("/newsletter"), changeFrequency: "monthly", priority: 0.6 },
    ...["/politica-de-privacidade", "/termos-de-uso", "/lgpd"].map((path) => ({
      url: url(path),
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
    ...categories.filter(isCategoryIndexable).map((category) => ({
      url: url(categoryHref(category)),
      lastModified: articles.find((a) => a.category.slug === category.slug)?.publishedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...articles.map((article) => ({
      url: url(articleHref(article)),
      lastModified: article.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...(isLiveRoute("/biblioteca")
      ? [{ url: url("/biblioteca"), changeFrequency: "monthly" as const, priority: 0.7 }]
      : []),
    ...books.map((book) => ({ url: url(bookHref(book)), changeFrequency: "monthly" as const, priority: 0.6 })),
    // S5: app e contato entram junto com o menu (quando estiverem em LIVE_ROUTES).
    ...(isLiveRoute("/aplicativo")
      ? [
          { url: url("/aplicativo"), changeFrequency: "weekly" as const, priority: 0.8 },
          { url: url("/aplicativo/privacidade"), changeFrequency: "yearly" as const, priority: 0.3 },
        ]
      : []),
    ...(isLiveRoute("/contato") ? [{ url: url("/contato"), changeFrequency: "yearly" as const, priority: 0.3 }] : []),
    // S6: arquivo da carta, só quando houver cartas publicadas.
    ...(editions.length > 0
      ? [
          {
            url: url(EDITIONS_PATH),
            lastModified: editions[0]?.sentAt,
            changeFrequency: "weekly" as const,
            priority: 0.5,
          },
          ...editions.map((edition) => ({
            url: url(editionHref(edition)),
            lastModified: edition.sentAt,
            changeFrequency: "yearly" as const,
            priority: 0.5,
          })),
        ]
      : []),
    // S6: ferramentas (código, sem painel).
    ...(isLiveRoute("/ferramentas")
      ? [
          { url: url("/ferramentas"), changeFrequency: "monthly" as const, priority: 0.6 },
          ...TOOLS.map((tool) => ({ url: url(toolHref(tool)), changeFrequency: "monthly" as const, priority: 0.8 })),
        ]
      : []),
    ...tags
      .filter(
        (tag) => articles.filter((a) => a.tags?.some((t) => t.slug === tag.slug)).length >= MIN_ARTICLES_TO_INDEX_TAG,
      )
      .map((tag) => ({ url: url(`/tags/${tag.slug}`), changeFrequency: "weekly" as const, priority: 0.4 })),
  ];
}
