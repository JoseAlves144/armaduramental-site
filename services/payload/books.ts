import { cacheLife, cacheTag } from "next/cache";
import {
  normalizeRating,
  toParagraphs,
  type Book,
  type BookCover,
  type BookRepository,
  type BookSummary,
  type DraftBookReader,
} from "@/features/books/domain/book";
import type * as Cms from "@/types/payload-types";
import { payloadClient } from "./client";

/**
 * Adaptador da Biblioteca sobre o Payload (S-31). Mesmo modelo do blog: leitura cacheada com a etiqueta "books",
 * refeita quando o painel salva. Poucos livros: buscar todos e filtrar aqui é simples e rápido.
 */
const PUBLISHED = { _status: { equals: "published" } } as const;

function toCover(media: Cms.Book["cover"]): BookCover | undefined {
  if (typeof media !== "object" || media === null || !media.url || !media.width || !media.height) return undefined;
  return { url: media.url, alt: media.alt, width: media.width, height: media.height };
}

export function toBookSummary(doc: Cms.Book): BookSummary {
  return {
    slug: doc.slug,
    title: doc.title,
    author: doc.author,
    year: doc.year,
    brPublisher: doc.brPublisher ?? undefined,
    theme: doc.theme,
    attribute: doc.attribute,
    cover: toCover(doc.cover),
    personalRating: normalizeRating(doc.personalRating),
  };
}

export function toBook(doc: Cms.Book): Book {
  return {
    ...toBookSummary(doc),
    audience: doc.audience,
    summary: toParagraphs(doc.summary),
    keyLessons: (doc.keyLessons ?? []).map((lesson) => lesson.text.trim()).filter(Boolean),
    caveats: toParagraphs(doc.caveats),
    personalNote: doc.personalNote?.trim() || undefined,
    seo: { title: doc.seo?.title ?? undefined, description: doc.seo?.description ?? undefined },
    modifiedAt: doc.updatedAt,
  };
}

async function publishedDocs(): Promise<Cms.Book[]> {
  "use cache";
  cacheTag("books");
  cacheLife("max");
  const payload = await payloadClient();
  const result = await payload.find({
    collection: "books",
    where: PUBLISHED,
    sort: ["order", "title"],
    depth: 1,
    limit: 0,
    pagination: false,
    overrideAccess: false,
  });
  return result.docs;
}

export const payloadBookRepository: BookRepository = {
  async listFeatured(limit) {
    return (await publishedDocs())
      .filter((doc) => doc.featured !== false)
      .slice(0, limit)
      .map(toBookSummary);
  },
  async listBooks() {
    return (await publishedDocs()).map(toBookSummary);
  },
  async getBook(slug) {
    const doc = (await publishedDocs()).find((d) => d.slug === slug);
    return doc ? toBook(doc) : null;
  },
};

/** Prévia de rascunho: sem cache, e só depois de a rota confirmar que quem pede está logado no painel. */
export const payloadDraftBookReader: DraftBookReader = {
  async getDraft(id) {
    const numericId = Number(id);
    if (!Number.isInteger(numericId)) return null;
    const payload = await payloadClient();
    const doc = await payload.findByID({
      collection: "books",
      id: numericId,
      draft: true,
      depth: 1,
      disableErrors: true,
    });
    return doc ? toBook(doc) : null;
  },
};
