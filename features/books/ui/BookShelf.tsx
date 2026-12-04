import { AppLink as Link } from "@/components/ui/AppLink";
import { bookHref, type BookSummary } from "../domain/book";

/**
 * Estante horizontal com rolagem nativa e "encaixe" (scroll-snap). Funciona com toque, trackpad e teclado
 * (a lista recebe foco e rola com as setas). Capas tipográficas: não usamos capas oficiais sem licença.
 */
export function BookShelf({ books }: { books: BookSummary[] }) {
  return (
    <ul
      aria-label="Livros recomendados"
      tabIndex={0}
      className="-mx-[max(20px,4vw)] flex snap-x snap-mandatory scroll-px-[max(20px,4vw)] [scrollbar-width:thin] gap-5 overflow-x-auto px-[max(20px,4vw)] pb-3"
    >
      {books.map((book) => (
        <li key={book.slug} className="w-[168px] shrink-0 snap-start">
          <Link href={bookHref(book)} className="group block">
            <div className="duration-hover flex aspect-[2/3] flex-col justify-between rounded-xs border border-line bg-gradient-to-br from-surface-hover to-canvas-deep p-3.5 transition-colors group-hover:border-ink-muted">
              <span className="text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-muted uppercase">
                {book.author}
              </span>
              <span className="font-display text-[0.9375rem] leading-tight font-semibold">{book.title}</span>
            </div>
            <p className="mt-2.5 text-sm leading-snug text-ink-muted">
              {book.author.split(" ").at(-1)} ({book.year}) · {book.theme}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
