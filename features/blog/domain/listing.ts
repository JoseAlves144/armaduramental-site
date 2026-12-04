import { sortByNewest, type Article, type ArticleSummary } from "./article";

/** Regras de listagem do blog: paginação e artigos relacionados. Funções puras. */

export const PAGE_SIZE = 9;

export interface Page<T> {
  items: T[];
  page: number;
  totalPages: number;
  totalItems: number;
}

/** Página fora do intervalo devolve `null` (a rota responde 404 em vez de uma lista vazia). */
export function paginate<T>(items: T[], page: number, pageSize = PAGE_SIZE): Page<T> | null {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  if (!Number.isInteger(page) || page < 1 || page > totalPages) return null;
  return { items: items.slice((page - 1) * pageSize, page * pageSize), page, totalPages, totalItems: items.length };
}

/** "/blog" + página 1 → "/blog"; página 2 → "/blog/pagina/2" (doc 02: sem ?page=, URL limpa). */
export function pageHref(basePath: string, page: number): string {
  return page <= 1 ? basePath : `${basePath}/pagina/${page}`;
}

/**
 * Relacionados (S-19): primeiro os escolhidos no painel; completa com pontuação automática
 * (mesma categoria vale 2, cada tag em comum vale 1), desempate pelo mais recente.
 */
export function relatedArticles(
  article: Pick<Article, "slug" | "category" | "tags" | "manualRelatedSlugs">,
  candidates: ArticleSummary[],
  limit = 3,
): ArticleSummary[] {
  const others = candidates.filter((candidate) => candidate.slug !== article.slug);
  const manual = article.manualRelatedSlugs
    .map((slug) => others.find((candidate) => candidate.slug === slug))
    .filter((candidate): candidate is ArticleSummary => candidate !== undefined);
  const tagSlugs = new Set(article.tags.map((tag) => tag.slug));
  const score = (candidate: ArticleSummary) =>
    (candidate.category.slug === article.category.slug ? 2 : 0) +
    (candidate.tags ?? []).filter((tag) => tagSlugs.has(tag.slug)).length;
  const automatic = sortByNewest(others)
    .filter((candidate) => !manual.includes(candidate))
    .map((candidate, index) => ({ candidate, score: score(candidate), index }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(({ candidate }) => candidate);
  return [...manual, ...automatic].slice(0, limit);
}
