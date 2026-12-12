/**
 * Arquivo público da carta de domingo (S-45). O texto vem do editor do painel (Lexical em JSON); a página o
 * renderiza com o mesmo componente dos artigos, montado em app/ (a feature não depende do blog).
 */
export interface EditionNode {
  type: string;
  children?: EditionNode[];
  [key: string]: unknown;
}

export interface NewsletterEditionSummary {
  number: number;
  slug: string;
  title: string;
  /** Data de envio (ISO). */
  sentAt: string;
  excerpt: string;
}

export interface NewsletterEdition extends NewsletterEditionSummary {
  body: { root: EditionNode };
  modifiedAt: string;
}

export interface EditionRepository {
  /** Edições publicadas, da mais nova para a mais antiga. */
  listEditions(): Promise<NewsletterEditionSummary[]>;
  getEdition(slug: string): Promise<NewsletterEdition | null>;
}

export const EDITIONS_PATH = "/newsletter/edicoes";

export function editionHref(edition: Pick<NewsletterEditionSummary, "slug">): string {
  return `${EDITIONS_PATH}/${edition.slug}`;
}

export function editionLabel(edition: Pick<NewsletterEditionSummary, "number">): string {
  return `Carta nº ${edition.number}`;
}

/** "7 de dezembro de 2026", no dia do Brasil (o painel grava a data ao meio-dia). */
export function formatSentAt(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  }).format(new Date(iso));
}

/** Mais nova primeiro (número maior); empate impossível (o número é único no painel). */
export function sortEditions<T extends Pick<NewsletterEditionSummary, "number">>(editions: T[]): T[] {
  return [...editions].sort((a, b) => b.number - a.number);
}

/** Carta anterior (número menor) e seguinte (número maior), para navegar entre edições. */
export function adjacentEditions(
  editions: NewsletterEditionSummary[],
  slug: string,
): { previous?: NewsletterEditionSummary; next?: NewsletterEditionSummary } {
  const sorted = sortEditions(editions);
  const index = sorted.findIndex((edition) => edition.slug === slug);
  if (index === -1) return {};
  return { next: sorted[index - 1], previous: sorted[index + 1] };
}
