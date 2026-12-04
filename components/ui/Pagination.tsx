import { AppLink as Link } from "@/components/ui/AppLink";
import { buttonClasses } from "@/components/ui/Button";

/**
 * Paginação simples: anterior · "Página X de Y" · próxima. Com poucos artigos por página e um artigo por semana,
 * números de página seriam ruído. `hrefFor(page)` monta a URL (ex.: /blog/pagina/2).
 */
export function Pagination({
  page,
  totalPages,
  hrefFor,
}: {
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
}) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label="Paginação" className="flex items-center justify-between gap-4">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} rel="prev" className={buttonClasses({ variant: "secondary" })}>
          ← Mais recentes
        </Link>
      ) : (
        <span />
      )}
      <p className="text-sm text-ink-muted" aria-current="page">
        Página {page} de {totalPages}
      </p>
      {page < totalPages ? (
        <Link href={hrefFor(page + 1)} rel="next" className={buttonClasses({ variant: "secondary" })}>
          Mais antigos →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
