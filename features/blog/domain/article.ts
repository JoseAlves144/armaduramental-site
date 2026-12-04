import type { Attribute } from "@/types/attribute";

/** Domínio do blog: tipos e regras puras (sem Next.js nem CMS). Doc 05 §2. */

export interface Category {
  slug: string;
  name: string;
  attribute: Attribute;
}

export interface CategoryWithCount extends Category {
  articleCount: number;
}

/** Ilustração de capa gerada em SVG até existirem imagens reais no CMS (S2). */
export type CoverMotif = "curve" | "battery" | "year" | "shield" | "trigger";

export interface ArticleSummary {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  /** Data ISO "AAAA-MM-DD". */
  publishedAt: string;
  readingMinutes: number;
  cover: { motif: CoverMotif };
}

/**
 * Toda categoria com conteúdo tem página, mas ela só entra no Google com pelo menos 2 artigos: página com um
 * artigo só é "fina" para o buscador (doc 02 §4).
 */
export const MIN_ARTICLES_TO_INDEX_CATEGORY = 2;

export function articleHref(article: Pick<ArticleSummary, "slug" | "category">): string {
  return `/blog/${article.category.slug}/${article.slug}`;
}

export function categoryHref(category: Pick<Category, "slug">): string {
  return `/blog/${category.slug}`;
}

export function sortByNewest<T extends Pick<ArticleSummary, "publishedAt" | "slug">>(articles: T[]): T[] {
  return [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug));
}

/** Categorias com conteúdo, as mais usadas primeiro. Categorias vazias nunca aparecem para o visitante. */
export function categoriesWithContent(categories: CategoryWithCount[]): CategoryWithCount[] {
  return categories
    .filter((category) => category.articleCount > 0)
    .sort((a, b) => b.articleCount - a.articleCount || a.name.localeCompare(b.name, "pt-BR"));
}

export function isCategoryIndexable(category: Pick<CategoryWithCount, "articleCount">): boolean {
  return category.articleCount >= MIN_ARTICLES_TO_INDEX_CATEGORY;
}

const DATE_FORMAT = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-12-07" → "07 de dez. de 2026". Em UTC, para a data não "voltar um dia" no fuso do Brasil. */
export function formatPublishedAt(isoDate: string): string {
  return DATE_FORMAT.format(new Date(`${isoDate}T00:00:00Z`));
}

export function readingTimeLabel(minutes: number): string {
  return `${Math.max(1, Math.round(minutes))} min de leitura`;
}
