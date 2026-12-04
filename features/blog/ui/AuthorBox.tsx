import type { Author } from "../domain/article";

/** Caixa curta do autor (E-E-A-T). A página do autor chega com o Sobre (S3). */
export function AuthorBox({ author }: { author: Author }) {
  return (
    <section aria-label="Sobre o autor" className="rounded-sm border border-line bg-surface p-5">
      <p className="text-sm text-ink-muted">Escrito por</p>
      <p className="mt-1 font-display text-lg font-semibold">{author.name}</p>
      {author.role ? <p className="text-sm text-ink-muted">{author.role}</p> : null}
      {author.bio ? <p className="mt-3 text-ink-muted">{author.bio}</p> : null}
    </section>
  );
}
