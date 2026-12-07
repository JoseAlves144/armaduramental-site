import { ATTRIBUTES, type Attribute } from "@/types/attribute";

/** Domínio da Biblioteca (doc 05 §2, coleção Book). Puro: sem Next.js nem Payload. */

export interface BookCover {
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface BookSummary {
  slug: string;
  title: string;
  author: string;
  /** Ano da obra original (Meditações: c. 180). */
  year: number;
  /** Editora da edição brasileira, quando conferida. */
  brPublisher?: string;
  /** Tema-chave em poucas palavras ("identidade e ambiente"). */
  theme: string;
  attribute: Attribute;
  /** Capa enviada no painel. Sem ela, a capa tipográfica da marca (capas oficiais exigem licença). */
  cover?: BookCover;
  /** Nota pessoal de 1 a 5; sem nota, a página não mostra estrelas. */
  personalRating?: number;
}

export interface Book extends BookSummary {
  /** Para quem é o livro, em uma frase. */
  audience: string;
  /** Resumo em parágrafos. */
  summary: string[];
  keyLessons: string[];
  /** Cuidados e críticas, em parágrafos (honestidade intelectual). */
  caveats: string[];
  personalNote?: string;
  seo: { title?: string; description?: string };
  modifiedAt: string;
}

/** Porta de dados da Biblioteca, implementada em services/. Só livros PUBLICADOS. */
export interface BookRepository {
  /** Livros da estante da Home: os marcados como destaque, na ordem do painel. */
  listFeatured(limit: number): Promise<BookSummary[]>;
  listBooks(): Promise<BookSummary[]>;
  getBook(slug: string): Promise<Book | null>;
}

/** Leitura de rascunhos para a prévia da equipe. */
export interface DraftBookReader {
  getDraft(id: string): Promise<Book | null>;
}

export function bookHref(book: Pick<BookSummary, "slug">): string {
  return `/biblioteca/${book.slug}`;
}

export async function getFeaturedBooks(repository: BookRepository, limit = 6): Promise<BookSummary[]> {
  return repository.listFeatured(limit);
}

/** Livros citados por um artigo, na ordem do artigo; ignora os que não estão publicados. */
export function citedBooks(slugs: readonly string[] | undefined, published: BookSummary[]): BookSummary[] {
  return (slugs ?? [])
    .map((slug) => published.find((book) => book.slug === slug))
    .filter((book): book is BookSummary => book !== undefined);
}

export const MAX_RATING = 5;

/** Nota válida (inteiro de 1 a 5) ou undefined. */
export function normalizeRating(value: unknown): number | undefined {
  return typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= MAX_RATING ? value : undefined;
}

/** Texto para leitores de tela e para o Google: "Nota 4 de 5". */
export function ratingLabel(rating: number): string {
  return `Nota ${rating} de ${MAX_RATING}`;
}

/** "James Clear (2018)"; obras antigas: "Marco Aurélio (c. 180)". */
export function bookByline(book: Pick<BookSummary, "author" | "year">): string {
  return `${book.author} (${book.year < 1000 ? `c. ${book.year}` : book.year})`;
}

/** Texto em parágrafos: separa por linha em branco e descarta vazios. */
export function toParagraphs(text: string | null | undefined): string[] {
  return (text ?? "")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

export interface BookShelfGroup {
  attribute: Attribute;
  label: string;
  books: BookSummary[];
}

/**
 * Biblioteca organizada por atributo do app (o "filtro por tema"): cada grupo é uma seção com âncora,
 * sem JavaScript. Ordem dos grupos = ordem dos atributos no app; dentro do grupo, a ordem recebida.
 */
export function groupByAttribute(books: BookSummary[]): BookShelfGroup[] {
  return (Object.keys(ATTRIBUTES) as Attribute[])
    .map((attribute) => ({
      attribute,
      label: ATTRIBUTES[attribute].label,
      books: books.filter((book) => book.attribute === attribute),
    }))
    .filter((group) => group.books.length > 0);
}
