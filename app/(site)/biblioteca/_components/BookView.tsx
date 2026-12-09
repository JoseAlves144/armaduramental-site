import { AppLink } from "@/components/ui/AppLink";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleGrid, type ArticleSummary } from "@/features/blog";
import { BookCover, StarRating, bookByline, bookHref, type Book } from "@/features/books";
import { NewsletterSignup } from "@/features/newsletter";
import { bookJsonLd } from "@/lib/seo/json-ld";
import { site } from "@/lib/site/config";
import { canLink } from "@/lib/site/links";
import { ATTRIBUTES, attributeTag } from "@/types/attribute";
import { subscribeAction } from "../../_newsletter/actions";
import { newsletterEnabled } from "../../_newsletter/deps";

/**
 * Página do livro (wireframe, doc 03): ficha, nota pessoal, resumo, ensinamentos, críticas e os artigos que o
 * citam. Usada pela rota pública e pela prévia; `preview` desliga os dados estruturados.
 */
export function BookView({
  book,
  citedBy,
  preview = false,
}: {
  book: Book;
  citedBy: ArticleSummary[];
  preview?: boolean;
}) {
  const url = new URL(bookHref(book), site.url).toString();
  const attribute = ATTRIBUTES[book.attribute];
  return (
    <main id="conteudo" className="flex-1">
      <article>
        <header className="container-page pt-10 md:pt-14">
          <Breadcrumb
            siteUrl={site.url}
            items={[
              { label: "Início", href: "/" },
              { label: "Biblioteca", href: "/biblioteca" },
              { label: book.title },
            ]}
          />
          <div className="mt-8 grid gap-8 sm:grid-cols-[180px_1fr] md:grid-cols-[220px_1fr] md:gap-12">
            <BookCover book={book} sizes="220px" priority className="w-[160px] sm:w-full" />
            <div className="max-w-[720px]">
              <Badge>
                {attribute.label} · {attributeTag(book.attribute)}
              </Badge>
              <h1 className="mt-4 text-[clamp(2rem,4.6vw,3.25rem)] leading-[1.1] font-bold tracking-[-0.01em]">
                {book.title}
              </h1>
              <p className="mt-3 text-lg text-ink-muted">
                {bookByline(book)}
                {book.brPublisher ? ` · Edição brasileira: ${book.brPublisher}` : null}
              </p>
              <p className="mt-6 text-lg">
                <span className="font-semibold">Para quem é: </span>
                {book.audience}
              </p>
              {book.personalRating ? (
                <figure className="mt-6 rounded-md border border-line bg-surface p-5">
                  <figcaption className="flex flex-wrap items-center gap-3 text-sm font-semibold tracking-[0.08em] text-ink-muted uppercase">
                    Nossa nota
                    <StarRating rating={book.personalRating} />
                  </figcaption>
                  {book.personalNote ? <blockquote className="mt-3 text-ink">{book.personalNote}</blockquote> : null}
                </figure>
              ) : null}
            </div>
          </div>
        </header>

        <div className="container-reading py-12 md:py-16">
          <div className="article-prose">
            <h2 id="resumo">Resumo</h2>
            {book.summary.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <h2 id="ensinamentos">Principais ensinamentos</h2>
            <ol>
              {book.keyLessons.map((lesson, index) => (
                <li key={index}>{lesson}</li>
              ))}
            </ol>

            <h2 id="criticas">Cuidados e críticas</h2>
            {book.caveats.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <aside
            aria-label="No app Armadura Mental"
            className="article-callout mt-12 border border-line bg-gradient-to-br from-surface to-canvas-deep"
          >
            <p className="font-display text-lg font-semibold">
              No app: atributo {attribute.label} ({attribute.code})
            </p>
            <p className="mt-2 text-ink-muted">
              No Armadura Mental, cada hábito fortalece um atributo. As ideias deste livro treinam{" "}
              {attribute.label.toLowerCase()}.
            </p>
            {canLink("/aplicativo") ? (
              <p className="mt-4">
                <AppLink href="/aplicativo" className="font-semibold text-accent underline-offset-2 hover:underline">
                  Conhecer o app →
                </AppLink>
              </p>
            ) : null}
          </aside>
        </div>
      </article>

      {citedBy.length > 0 ? (
        <Section labelledBy="citado-titulo" tone="deep">
          <h2 id="citado-titulo" className="mb-8 text-[clamp(1.5rem,2.6vw,1.875rem)] font-semibold">
            Artigos que citam este livro
          </h2>
          <ArticleGrid articles={citedBy} />
        </Section>
      ) : null}

      <Section labelledBy="newsletter-titulo">
        <NewsletterSignup
          titleId="newsletter-titulo"
          action={subscribeAction}
          enabled={newsletterEnabled}
          source={`livro:${book.slug}`}
        />
      </Section>

      {preview ? null : (
        <JsonLd
          data={bookJsonLd(site, {
            url,
            title: book.title,
            author: book.author,
            year: book.year,
            description: book.seo.description ?? book.summary[0] ?? book.audience,
            imageUrl: book.cover ? new URL(book.cover.url, site.url).toString() : undefined,
            brPublisher: book.brPublisher,
            rating: book.personalRating,
            reviewBody: book.personalNote,
          })}
        />
      )}
    </main>
  );
}
