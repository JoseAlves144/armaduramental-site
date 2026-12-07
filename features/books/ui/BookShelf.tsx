import type { ReactNode } from "react";
import { AppLink as Link } from "@/components/ui/AppLink";
import { canLink } from "@/lib/site/links";
import { bookByline, bookHref, type BookSummary } from "../domain/book";
import { BookCover } from "./BookCover";
import { StarRating } from "./StarRating";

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
          <BookTile book={book} />
        </li>
      ))}
    </ul>
  );
}

/** Grade da página /biblioteca: as mesmas fichas da estante, em colunas. */
export function BookGrid({ books }: { books: BookSummary[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
      {books.map((book) => (
        <li key={book.slug}>
          <BookTile book={book} />
        </li>
      ))}
    </ul>
  );
}

function BookTile({ book }: { book: BookSummary }) {
  return (
    <BookLink href={bookHref(book)}>
      <BookCover book={book} />
      <p className="mt-2.5 text-sm leading-snug text-ink-muted">
        <span className="sr-only">{book.title}, </span>
        {bookByline({ author: book.author.split(" ").at(-1) ?? book.author, year: book.year })} · {book.theme}
      </p>
      {book.personalRating ? <StarRating rating={book.personalRating} size={14} className="mt-1.5" /> : null}
    </BookLink>
  );
}

/** Sem a página do livro no ar (site público antes da publicação), a capa aparece sem link (lib/site/links.ts). */
function BookLink({ href, children }: { href: string; children: ReactNode }) {
  if (!canLink(href)) return <div className="block">{children}</div>;
  return (
    <Link href={href} className="group block">
      {children}
    </Link>
  );
}
