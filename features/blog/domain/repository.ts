import type { Article, ArticleSummary, CategoryDetail, Tag } from "./article";

/**
 * Porta de dados do blog, implementada em `services/` (Payload). A interface não sabe de onde os dados vêm:
 * trocar de CMS não muda nenhum componente. Só conteúdo PUBLICADO, exceto `getDraft` (prévia da equipe).
 */
export interface ArticleRepository {
  /** Todos os artigos publicados, do mais novo para o mais antigo. */
  listArticles(): Promise<ArticleSummary[]>;
  /** Todas as categorias com a contagem de artigos publicados (inclusive as vazias). */
  listCategories(): Promise<CategoryDetail[]>;
  listTags(): Promise<Tag[]>;
  getArticle(categorySlug: string, slug: string): Promise<Article | null>;
}

/** Leitura de rascunhos para a prévia. Separada para que páginas públicas nunca a recebam. */
export interface DraftArticleReader {
  getDraft(id: string): Promise<Article | null>;
}
