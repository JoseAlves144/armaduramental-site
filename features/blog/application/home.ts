import { categoriesWithContent, sortByNewest, type ArticleSummary, type CategoryWithCount } from "../domain/article";
import type { ArticleRepository } from "../domain/repository";

/** Casos de uso do blog usados na Home. Recebem o repositório (injeção de dependência) para serem testáveis. */

export async function getLatestArticles(repository: ArticleRepository, limit = 3): Promise<ArticleSummary[]> {
  return sortByNewest(await repository.listArticles()).slice(0, limit);
}

export async function getHomeCategories(repository: ArticleRepository): Promise<CategoryWithCount[]> {
  return categoriesWithContent(await repository.listCategories());
}
