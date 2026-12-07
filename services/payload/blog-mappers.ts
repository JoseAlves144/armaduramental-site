import type {
  Article,
  ArticleSummary,
  Author,
  CategoryDetail,
  CoverMotif,
  ImageAsset,
  Tag,
} from "@/features/blog/domain/article";
import type { LexicalNode, RichTextDocument } from "@/features/blog/domain/rich-text";
import type * as Cms from "@/types/payload-types";

/**
 * Tradução do formato do Payload para o domínio do blog. Funções puras (testáveis sem banco).
 * Relações chegam populadas (depth ≥ 1); se vierem só como id, o artigo é descartado em vez de quebrar a página.
 */
type Populated<T> = T | number | null | undefined;
const isDoc = <T extends object>(value: Populated<T>): value is T => typeof value === "object" && value !== null;

export const toDate = (iso: string) => iso.slice(0, 10);

export function toCategory(category: Cms.Category, articleCount = 0): CategoryDetail {
  return {
    slug: category.slug,
    name: category.name,
    attribute: category.attribute,
    description: category.description ?? undefined,
    articleCount,
  };
}

export const toTag = (tag: Cms.Tag): Tag => ({ slug: tag.slug, name: tag.name });

export const toAuthor = (author: Cms.Author): Author => ({
  slug: author.slug,
  name: author.name,
  role: author.role ?? undefined,
  bio: author.bio ?? undefined,
});

export function toImage(media: Populated<Cms.Media>): ImageAsset | undefined {
  if (!isDoc(media) || !media.url || !media.width || !media.height) return undefined;
  return { url: media.url, alt: media.alt, width: media.width, height: media.height };
}

export function toSummary(doc: Cms.Article): ArticleSummary | null {
  if (!isDoc(doc.category)) return null;
  return {
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt,
    category: toCategory(doc.category),
    publishedAt: toDate(doc.publishedAt),
    readingMinutes: doc.readingMinutes ?? 1,
    cover: { motif: doc.coverMotif as CoverMotif, image: toImage(doc.cover) },
    tags: (doc.tags ?? []).filter(isDoc).map(toTag),
    // Livro em rascunho chega só como id (o público não pode lê-lo) e fica de fora.
    bookSlugs: (doc.relatedBooks ?? []).filter(isDoc).map((book) => book.slug),
  };
}

/** `hrefById`: endereço público de cada artigo publicado, para resolver links internos do texto. */
export function toArticle(doc: Cms.Article, hrefById: Map<number, string>): Article | null {
  const summary = toSummary(doc);
  if (!summary || !isDoc(doc.author)) return null;
  return {
    ...summary,
    id: String(doc.id),
    contentUpdatedAt: doc.contentUpdatedAt ? toDate(doc.contentUpdatedAt) : undefined,
    modifiedAt: doc.updatedAt,
    author: toAuthor(doc.author),
    tags: summary.tags ?? [],
    body: resolveInternalLinks(doc.body as unknown as RichTextDocument, hrefById),
    faq: (doc.faq ?? []).map(({ question, answer }) => ({ question, answer })),
    references: doc.references ?? [],
    manualRelatedSlugs: (doc.relatedArticles ?? []).filter(isDoc).map((a) => a.slug),
    sourceInstagramUrl: doc.sourceInstagramUrl ?? undefined,
    seo: {
      title: doc.seo?.title ?? undefined,
      description: doc.seo?.description ?? undefined,
      noindex: doc.seo?.noindex ?? false,
    },
  };
}

/**
 * Links internos do editor guardam o id do artigo. Aqui viram URL; link para artigo não publicado vira texto
 * simples (nunca um link quebrado).
 */
export function resolveInternalLinks(document: RichTextDocument, hrefById: Map<number, string>): RichTextDocument {
  const visit = (node: LexicalNode): LexicalNode => {
    const children = node.children?.map(visit);
    if (node.type === "link") {
      const fields = (node.fields ?? {}) as { linkType?: string; doc?: { value?: unknown } };
      if (fields.linkType === "internal") {
        const value = fields.doc?.value;
        const id = typeof value === "object" && value !== null ? (value as { id: number }).id : Number(value);
        const href = hrefById.get(id);
        return href
          ? { ...node, children, fields: { ...fields, linkType: "custom", url: href, doc: undefined } }
          : { type: "fragment", children };
      }
    }
    return children ? { ...node, children } : node;
  };
  return { root: visit(document.root) };
}
