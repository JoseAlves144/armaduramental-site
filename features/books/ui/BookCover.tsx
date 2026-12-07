import { cn } from "@/lib/ui/cn";
import type { BookSummary } from "../domain/book";

/** Larguras que o otimizador do Next já aceita por padrão (imageSizes/deviceSizes). */
const WIDTHS = [256, 384, 640] as const;
const optimized = (url: string, width: number) => `/_next/image?url=${encodeURIComponent(url)}&w=${width}&q=75`;

/**
 * Capa do livro: a imagem enviada no painel (só com licença) ou a capa tipográfica da marca, proporção 2:3.
 * Decorativa quando o título aparece ao lado (alt vazio na tipográfica: o texto já está na página).
 *
 * Capa enviada: <img> comum apontando para o otimizador do Next (mesmo caminho que o next/image usa, permitido
 * pela CSP do site). Usar o componente next/image aqui acrescentava 6,7 KB de JavaScript à Biblioteca inteira,
 * mesmo sem nenhuma capa enviada, e estourava o orçamento de 160 KB.
 */
export function BookCover({
  book,
  sizes = "168px",
  priority = false,
  className,
}: {
  book: Pick<BookSummary, "title" | "author" | "cover">;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const frame = cn("relative aspect-[2/3] overflow-hidden rounded-xs border border-line", className);
  const { cover } = book;
  if (cover) {
    return (
      <div className={frame}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ver comentário do componente */}
        <img
          src={optimized(cover.url, 384)}
          srcSet={WIDTHS.map((width) => `${optimized(cover.url, width)} ${width}w`).join(", ")}
          sizes={sizes}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className={cn(
        frame,
        "duration-hover flex flex-col justify-between bg-gradient-to-br from-surface-hover to-canvas-deep p-3.5 transition-colors group-hover:border-ink-muted",
      )}
    >
      <span className="text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-muted uppercase">{book.author}</span>
      <span className="font-display text-[0.9375rem] leading-tight font-semibold">{book.title}</span>
    </div>
  );
}
