import type { Attribute } from "@/types/attribute";

/** Domínio da Biblioteca (doc 05 §2, coleção Book). Na S1 só o resumo usado na Home. */
export interface BookSummary {
  slug: string;
  title: string;
  author: string;
  year: number;
  /** Editora da edição brasileira, quando conferida. */
  brPublisher?: string;
  /** Tema-chave em poucas palavras ("identidade e ambiente"). */
  theme: string;
  attribute: Attribute;
}

export interface BookRepository {
  listFeatured(limit: number): Promise<BookSummary[]>;
}

export function bookHref(book: Pick<BookSummary, "slug">): string {
  return `/biblioteca/${book.slug}`;
}

export async function getFeaturedBooks(repository: BookRepository, limit = 6): Promise<BookSummary[]> {
  return repository.listFeatured(limit);
}
