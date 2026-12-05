import type { ReactNode } from "react";

/**
 * Página de leitura (legais, Sobre, newsletter): largura de leitura, título, linha de apoio e corpo com a mesma
 * tipografia dos artigos (`article-prose`). Botões e formulários vão em `after`, fora do texto: a regra de links
 * do texto (`.article-prose a`) deixaria os botões sem contraste.
 */
export function TextPage({
  eyebrow,
  title,
  lead,
  updatedAt,
  after,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  /** Data de atualização exibida nas páginas legais (AAAA-MM-DD). */
  updatedAt?: string;
  after?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
      <div className="container-reading py-16 md:py-24">
        {eyebrow ? <p className="text-sm font-semibold tracking-[0.08em] text-accent uppercase">{eyebrow}</p> : null}
        <h1 className="mt-3 text-[clamp(2rem,5vw,3rem)] leading-tight font-bold">{title}</h1>
        {lead ? <div className="mt-5 text-lg text-ink-muted">{lead}</div> : null}
        {updatedAt ? (
          <p className="mt-4 text-sm text-ink-muted">
            Atualizada em <time dateTime={updatedAt}>{updatedAt.split("-").reverse().join("/")}</time>
          </p>
        ) : null}
        {children ? <div className="article-prose mt-10">{children}</div> : null}
        {after ? <div className="mt-10">{after}</div> : null}
      </div>
    </main>
  );
}
