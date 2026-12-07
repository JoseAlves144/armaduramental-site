import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { EmptyState } from "@/components/ui/Section";
import { BookGrid, groupByAttribute } from "@/features/books";
import { requireFullSite } from "@/lib/site/guards";
import { site } from "@/lib/site/config";
import { repositories } from "@/services";

export const metadata: Metadata = {
  title: "Biblioteca",
  description:
    "Livros sobre hábitos, foco e disciplina, com resumo, principais ensinamentos e onde cada um exagera. Organizados pelos atributos do app.",
  alternates: { canonical: "/biblioteca" },
};

/**
 * Biblioteca (S-32). O "filtro por tema" são os atributos do app: fichas no topo levam à seção de cada um
 * (âncoras), sem JavaScript, e a página continua estática.
 */
export default async function LibraryPage() {
  requireFullSite();
  const groups = groupByAttribute(await repositories.books.listBooks());
  return (
    <main id="conteudo" className="container-page flex-1 py-12 md:py-16">
      <Breadcrumb siteUrl={site.url} items={[{ label: "Início", href: "/" }, { label: "Biblioteca" }]} />
      <h1 className="mt-6 text-[clamp(2rem,5vw,3.25rem)] font-bold">Biblioteca</h1>
      <p className="mt-4 max-w-[60ch] text-lg text-ink-muted">
        Livros que sustentam o método, com o que cada um ensina e onde ele exagera. Organizados pelo atributo que
        fortalecem no app.
      </p>

      {groups.length > 1 ? (
        <nav aria-label="Temas da biblioteca" className="mt-8">
          <ul className="flex flex-wrap gap-2.5">
            {groups.map((group) => (
              <li key={group.attribute}>
                <a
                  href={`#${group.attribute}`}
                  className="duration-hover inline-flex min-h-11 items-center gap-2.5 rounded-sm border border-line px-4 text-[0.9375rem] transition-colors hover:bg-surface-hover"
                >
                  {group.label}
                  <span className="text-[0.6875rem] font-semibold text-ink-muted">
                    <span className="sr-only">(</span>
                    {group.books.length}
                    <span className="sr-only"> {group.books.length === 1 ? "livro" : "livros"})</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      {groups.length === 0 ? (
        <div className="mt-10">
          <EmptyState title="Nenhum livro publicado ainda">Os primeiros livros estão em revisão.</EmptyState>
        </div>
      ) : (
        groups.map((group) => (
          <section
            key={group.attribute}
            aria-labelledby={`${group.attribute}-titulo`}
            className="mt-14 scroll-mt-24"
            id={group.attribute}
          >
            <h2 id={`${group.attribute}-titulo`} className="mb-6 text-[clamp(1.5rem,2.6vw,1.875rem)] font-semibold">
              {group.label}
            </h2>
            <BookGrid books={group.books} />
          </section>
        ))
      )}
    </main>
  );
}
