import { cn } from "@/lib/ui/cn";
import type { TocEntry } from "../domain/rich-text";

/**
 * Índice do artigo, gerado dos H2/H3. No computador fica fixo ao lado do texto; no celular vira um
 * "Neste artigo" que abre e fecha (details/summary nativo: acessível e sem JavaScript).
 */
export function TableOfContents({ entries, className }: { entries: TocEntry[]; className?: string }) {
  if (entries.length < 2) return null;
  const list = (
    <ol className="grid gap-2 text-[0.9375rem]">
      {entries.map((entry) => (
        <li key={entry.id} className={cn(entry.level === 3 && "pl-4")}>
          <a
            href={`#${entry.id}`}
            className="text-ink-muted decoration-line underline-offset-4 hover:text-ink hover:underline"
          >
            {entry.text}
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <nav aria-label="Neste artigo" className={className}>
      <details className="accordion rounded-sm border border-line px-4 py-3 lg:hidden">
        <summary className="flex cursor-pointer items-center justify-between font-semibold">Neste artigo</summary>
        <div className="mt-3">{list}</div>
      </details>
      <div className="hidden lg:block">
        <p className="mb-3 text-sm font-semibold tracking-[0.06em] text-ink-muted uppercase">Neste artigo</p>
        {list}
      </div>
    </nav>
  );
}
