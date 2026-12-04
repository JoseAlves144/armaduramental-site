import type { ArticleSummary, CategoryWithCount } from "./article";

/**
 * Porta de dados do blog. Implementada por `services/` (dados de exemplo na S1, Payload na S2).
 * A interface não sabe de onde os dados vêm: trocar de CMS não muda nenhum componente.
 */
export interface ArticleRepository {
  listArticles(): Promise<ArticleSummary[]>;
  listCategories(): Promise<CategoryWithCount[]>;
}
