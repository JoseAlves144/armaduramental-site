import { categoriesWithContent, type ArticleSummary, type CategoryWithCount } from "../domain/article";
import type { ArticleRepository } from "../domain/repository";

/** Casos de uso do blog usados na Home. */

export async function getLatestArticles(repository: ArticleRepository, limit = 3): Promise<ArticleSummary[]> {
  return (await repository.listArticles()).slice(0, limit);
}

export async function getHomeCategories(repository: ArticleRepository): Promise<CategoryWithCount[]> {
  return categoriesWithContent(await repository.listCategories());
}
