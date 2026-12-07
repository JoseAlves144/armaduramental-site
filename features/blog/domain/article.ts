import type { Attribute } from "@/types/attribute";
import type { RichTextDocument } from "./rich-text";

/** Domínio do blog: tipos e regras puras (sem Next.js nem CMS). Doc 05 §2. */

export interface Category {
  slug: string;
  name: string;
  attribute: Attribute;
}

export interface CategoryWithCount extends Category {
  articleCount: number;
}

export interface CategoryDetail extends CategoryWithCount {
  description?: string;
}

export interface Tag {
  slug: string;
  name: string;
}

export interface Author {
  slug: string;
  name: string;
  role?: string;
  bio?: string;
}

export interface ImageAsset {
  url: string;
  alt: string;
  width: number;
  height: number;
}

/** Ilustração de capa gerada em SVG (padrão das artes do Instagram). Uma imagem do CMS, se houver, a substitui. */
export type CoverMotif = "curve" | "battery" | "year" | "shield" | "trigger";

export interface ArticleSummary {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  /** Data ISO "AAAA-MM-DD". */
  publishedAt: string;
  readingMinutes: number;
  cover: { motif: CoverMotif; image?: ImageAsset };
  tags?: Tag[];
  /** Livros citados (slugs, só os publicados). A página do livro lista os artigos que o citam. */
  bookSlugs?: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** Artigo completo (página do artigo). */
export interface Article extends ArticleSummary {
  id: string;
  /** Última atualização de CONTEÚDO informada pela equipe ("Atualizado em"). */
  contentUpdatedAt?: string;
  /** Última alteração de qualquer tipo (lastmod do sitemap). ISO completo. */
  modifiedAt: string;
  author: Author;
  tags: Tag[];
  body: RichTextDocument;
  faq: FaqItem[];
  references: string[];
  /** Slugs escolhidos à mão no painel; vazio = automático. */
  manualRelatedSlugs: string[];
  sourceInstagramUrl?: string;
  seo: { title?: string; description?: string; noindex: boolean };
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
