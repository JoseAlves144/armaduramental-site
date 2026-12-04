import { findReference, formatReference } from "@/lib/references/verified";

/** Seção "Fontes": toda referência marcada no painel, com link para a publicação (DOI) quando houver. */
export function ArticleSources({ ids, instagramUrl }: { ids: string[]; instagramUrl?: string }) {
  const references = ids.map(findReference).filter((r) => r !== undefined);
  if (references.length === 0 && !instagramUrl) return null;
  return (
    <section aria-labelledby="fontes-titulo" className="border-t border-line pt-8">
      <h2 id="fontes-titulo" className="text-xl font-semibold">
        Fontes
      </h2>
      <ol className="mt-4 grid list-decimal gap-3 pl-5 text-[0.9375rem] text-ink-muted">
        {references.map((reference) => (
          <li key={reference.id}>
            {reference.url ? (
              <a href={reference.url} rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">
                {formatReference(reference)}
              </a>
            ) : (
              formatReference(reference)
            )}
          </li>
        ))}
      </ol>
      {instagramUrl ? (
        <p className="mt-4 text-sm text-ink-muted">
          Este artigo aprofunda um{" "}
          <a href={instagramUrl} rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">
            post do @armaduramental
          </a>
          .
        </p>
      ) : null}
    </section>
  );
}
