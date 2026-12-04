import {
  isCategoryIndexable,
  type Article,
  type ArticleSummary,
  type CategoryDetail,
  type Tag,
} from "../domain/article";
import { paginate, relatedArticles, type Page } from "../domain/listing";
import type { ArticleRepository } from "../domain/repository";
import { tableOfContents, type TocEntry } from "../domain/rich-text";

/** Casos de uso das páginas do blog. Recebem o repositório: testáveis sem banco. */

/** Tags só entram no Google com pelo menos 3 artigos (doc 02). */
export const MIN_ARTICLES_TO_INDEX_TAG = 3;

export interface ListingPage {
  page: Page<ArticleSummary>;
  categories: CategoryDetail[];
}

export async function getBlogListing(repository: ArticleRepository, pageNumber: number): Promise<ListingPage | null> {
  const [articles, categories] = await Promise.all([repository.listArticles(), repository.listCategories()]);
  const page = paginate(articles, pageNumber);
  return page ? { page, categories: categories.filter((c) => c.articleCount > 0) } : null;
}

export interface CategoryListing extends ListingPage {
  category: CategoryDetail;
  indexable: boolean;
}

export async function getCategoryListing(
  repository: ArticleRepository,
  categorySlug: string,
  pageNumber: number,
): Promise<CategoryListing | null> {
  const [articles, categories] = await Promise.all([repository.listArticles(), repository.listCategories()]);
  const category = categories.find((c) => c.slug === categorySlug);
  // Categoria sem nenhum artigo não tem página (doc 02 §4): evita página vazia indexável.
  if (!category || category.articleCount === 0) return null;
  const page = paginate(
    articles.filter((a) => a.category.slug === categorySlug),
    pageNumber,
  );
  if (!page) return null;
  return {
    page,
    category,
    categories: categories.filter((c) => c.articleCount > 0),
    indexable: isCategoryIndexable(category),
  };
}

export interface TagListing {
  tag: Tag;
  articles: ArticleSummary[];
  indexable: boolean;
}

export async function getTagListing(repository: ArticleRepository, tagSlug: string): Promise<TagListing | null> {
  const [articles, tags] = await Promise.all([repository.listArticles(), repository.listTags()]);
  const tag = tags.find((t) => t.slug === tagSlug);
  if (!tag) return null;
  const tagged = articles.filter((a) => a.tags?.some((t) => t.slug === tagSlug));
  if (tagged.length === 0) return null;
  return { tag, articles: tagged, indexable: tagged.length >= MIN_ARTICLES_TO_INDEX_TAG };
}

export interface ArticlePageData {
  article: Article;
  toc: TocEntry[];
  related: ArticleSummary[];
}

export async function getArticlePage(
  repository: ArticleRepository,
  categorySlug: string,
  slug: string,
): Promise<ArticlePageData | null> {
  const [article, all] = await Promise.all([repository.getArticle(categorySlug, slug), repository.listArticles()]);
  if (!article) return null;
  return { article, toc: tableOfContents(article.body), related: relatedArticles(article, all) };
}

/** Para gerar as páginas no build e o sitemap. */
export async function listArticleParams(repository: ArticleRepository) {
  return (await repository.listArticles()).map((a) => ({ categoria: a.category.slug, slug: a.slug }));
}
