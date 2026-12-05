import type { MetadataRoute } from "next";
import { articleHref, categoryHref, isCategoryIndexable, MIN_ARTICLES_TO_INDEX_TAG } from "@/features/blog";
import { site } from "@/lib/site/config";
import { repositories } from "@/services";

/**
 * Sitemap (doc 06): só páginas indexáveis. Antes do lançamento, só a página inicial (o resto é 404 na produção).
 * Regenerado junto com o blog: usa os mesmos dados cacheados com a etiqueta "articles".
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = (path: string) => new URL(path, site.url).toString();
  if (!site.showFullSite) return [{ url: url("/"), changeFrequency: "weekly", priority: 1 }];

  const [articles, categories, tags] = await Promise.all([
    repositories.articles.listArticles(),
    repositories.articles.listCategories(),
    repositories.articles.listTags(),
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
    ...tags
      .filter(
        (tag) => articles.filter((a) => a.tags?.some((t) => t.slug === tag.slug)).length >= MIN_ARTICLES_TO_INDEX_TAG,
      )
      .map((tag) => ({ url: url(`/tags/${tag.slug}`), changeFrequency: "weekly" as const, priority: 0.4 })),
  ];
}
