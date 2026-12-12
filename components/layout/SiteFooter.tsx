import { AppLink as Link } from "@/components/ui/AppLink";
import { Crest } from "@/components/brand/Crest";
import { Button } from "@/components/ui/Button";
import type { FooterColumn } from "@/lib/site/navigation";

/** Rodapé completo (doc 02 §2): 4 colunas, convite para a newsletter, assinatura da marca e brasão. */
export function SiteFooter({ siteName, columns, year }: { siteName: string; columns: FooterColumn[]; year: number }) {
  return (
    <footer className="border-t border-line/50 bg-canvas-deep pt-16 pb-10 print:hidden">
      <div className="container-page">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-line/60 pb-10">
          <div className="max-w-md">
            <p className="font-serif text-2xl italic">Uma carta por semana. Um sistema por carta.</p>
            <p className="mt-2 text-[0.9375rem] text-ink-muted">
              Método com fonte, aos domingos. Sem spam, sem motivação vazia.
            </p>
          </div>
          <Button href="/newsletter" variant="secondary">
            Assinar a newsletter
          </Button>
        </div>

        <nav aria-label="Rodapé" className="grid grid-cols-2 gap-8 py-10 md:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-sans text-sm font-semibold">{column.title}</h2>
              <ul className="mt-3 space-y-1">
                {column.items.map((item) => (
                  <li key={item.href}>
                    {item.external ? (
                      <a
                        href={item.href}
                        rel="noopener"
                        className="inline-block py-1 text-[0.9375rem] text-ink-muted hover:text-ink"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="inline-block py-1 text-[0.9375rem] text-ink-muted hover:text-ink"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line/60 pt-6 text-sm text-ink-muted">
          <span className="flex items-center gap-2.5">
            <Crest className="h-5 w-4.5 text-accent" />
            Forje sua armadura. Um dia de cada vez.
          </span>
          <span>
            © {year} {siteName}
          </span>
        </div>
      </div>
    </footer>
  );
}
