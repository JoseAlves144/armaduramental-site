import type { Metadata } from "next";
import { bookHref } from "@/features/books";
import { PLACEHOLDER_PARAM, requireFullSite, withPlaceholder } from "@/lib/site/guards";
import { notFoundOrRedirect } from "@/lib/site/not-found-or-redirect";
import { findRedirect, repositories } from "@/services";
import { BookView } from "../_components/BookView";

export async function generateStaticParams() {
  const books = await repositories.books.listBooks();
  return withPlaceholder(
    books.map((book) => ({ slug: book.slug })),
    { slug: PLACEHOLDER_PARAM },
  );
}

export async function generateMetadata({ params }: PageProps<"/biblioteca/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const book = await repositories.books.getBook(slug);
  if (!book) return {};
  const title = book.seo.title ?? `${book.title}, de ${book.author}: resumo e críticas`;
  const description =
    book.seo.description ?? `${book.audience} Resumo, principais ensinamentos e onde o livro exagera.`;
  return {
    title: { absolute: title.length <= 45 ? `${title} — Armadura Mental` : title },
    description,
    alternates: { canonical: bookHref(book) },
    openGraph: { type: "book", title, description, url: bookHref(book) },
  };
}

export default async function BookPage({ params }: PageProps<"/biblioteca/[slug]">) {
  requireFullSite();
  const { slug } = await params;
  const [book, articles] = await Promise.all([repositories.books.getBook(slug), repositories.articles.listArticles()]);
  if (!book) return notFoundOrRedirect(`/biblioteca/${slug}`, findRedirect);
  const citedBy = articles.filter((article) => article.bookSlugs?.includes(book.slug)).slice(0, 3);
  return <BookView book={book} citedBy={citedBy} />;
}
