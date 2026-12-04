import { notFound } from "next/navigation";
import { site } from "./config";

/** Páginas do site completo não existem na produção antes do lançamento (S3): respondem 404. */
export function requireFullSite(): void {
  if (!site.showFullSite) notFound();
}

/**
 * Com Cache Components, `generateStaticParams` precisa devolver ao menos um item. Com o banco vazio (Neon
 * recém-criado), devolvemos um parâmetro reserva que a página transforma em 404.
 */
export const PLACEHOLDER_PARAM = "_";

export function withPlaceholder<T extends Record<string, string>>(params: T[], placeholder: T): T[] {
  return params.length > 0 ? params : [placeholder];
}
