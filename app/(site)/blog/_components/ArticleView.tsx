import { Badge } from "@/components/ui/Badge";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ArticleBody,
  ArticleCover,
  ArticleGrid,
  ArticleSources,
  AuthorBox,
  ShareLinks,
  TableOfContents,
  articleHref,
  categoryHref,
  formatPublishedAt,
  readingTimeLabel,
  type Article,
  type ArticleSummary,
  type TocEntry,
} from "@/features/blog";
import { BookShelf, type BookSummary } from "@/features/books";
import { NewsletterSignup } from "@/features/newsletter";
import { toolForArticle, toolHref } from "@/features/tools";
import { AppLink } from "@/components/ui/AppLink";
import { canLink } from "@/lib/site/links";
import { subscribeAction } from "../../_newsletter/actions";
import { newsletterEnabled } from "../../_newsletter/deps";
import { articleJsonLd, faqJsonLd } from "@/lib/seo/json-ld";
import { site } from "@/lib/site/config";
import { attributeTag } from "@/types/attribute";
import Image from "next/image";

/**
 * Página do artigo (wireframe, doc 03). Usada pela rota pública e pela prévia de rascunho.
 * `preview`: sem dados estruturados (rascunho não é página pública).
 */
export function ArticleView({
  article,
  toc,
  related,
  books = [],
  preview = false,
}: {
  article: Article;
  toc: TocEntry[];
  related: ArticleSummary[];
  /** Livros citados (publicados), na ordem escolhida no painel. */
  books?: BookSummary[];
  preview?: boolean;
}) {
  const url = new URL(articleHref(article), site.url).toString();
  const faq = faqJsonLd(article.faq);
  return (
    <main id="conteudo" className="flex-1">
      <div aria-hidden className="reading-progress" />
      <article>
        <header className="container-page pt-10 md:pt-14">
          <Breadcrumb
            siteUrl={site.url}
            items={[
              { label: "Início", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: article.category.name, href: categoryHref(article.category) },
            ]}
          />
          <div className="mt-6 max-w-[860px]">
            <Badge>
              {article.category.name} · {attributeTag(article.category.attribute)}
            </Badge>
            <h1 className="mt-4 text-[clamp(2rem,4.6vw,3.25rem)] leading-[1.1] font-bold tracking-[-0.01em]">
              {article.title}
            </h1>
            <p className="mt-5 text-lg text-ink-muted">{article.excerpt}</p>
            <p className="mt-6 flex flex-wrap gap-x-2 text-[0.9375rem] text-ink-muted">
              <span>
                Por <span className="font-semibold text-ink">{article.author.name}</span>
              </span>
              <span aria-hidden>·</span>
              <time dateTime={article.publishedAt}>{formatPublishedAt(article.publishedAt)}</time>
              <span aria-hidden>·</span>
              <span>{readingTimeLabel(article.readingMinutes)}</span>
              {article.contentUpdatedAt ? (
                <>
                  <span aria-hidden>·</span>
                  <span>
                    Atualizado em{" "}
                    <time dateTime={article.contentUpdatedAt}>{formatPublishedAt(article.contentUpdatedAt)}</time>
                  </span>
                </>
              ) : null}
            </p>
          </div>
          <div className="relative mt-8 aspect-[21/9] overflow-hidden rounded-md border border-line bg-canvas-deep">
            {article.cover.image ? (
              <Image
                src={article.cover.image.url}
                alt={article.cover.image.alt}
                fill
                priority
                sizes="(min-width: 1240px) 1200px, 100vw"
                className="object-cover"
              />
            ) : (
              <ArticleCover motif={article.cover.motif} className="size-full" />
            )}
          </div>
        </header>

        <div className="container-page mt-10 grid gap-10 lg:grid-cols-[220px_minmax(0,680px)] lg:justify-between xl:grid-cols-[240px_minmax(0,680px)_1fr]">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <TableOfContents entries={toc} />
          </aside>
          <div className="min-w-0">
            <ArticleBody document={article.body} />
            <ToolCallout articleSlug={article.slug} />

            {article.faq.length > 0 ? (
              <section aria-labelledby="faq-titulo" className="mt-14">
                <h2 id="faq-titulo" className="text-[clamp(1.5rem,2.6vw,1.875rem)] font-semibold">
                  Perguntas frequentes
                </h2>
                <Accordion className="mt-5" items={article.faq} />
              </section>
            ) : null}

            <div className="mt-14 grid gap-8">
              <ArticleSources ids={article.references} instagramUrl={article.sourceInstagramUrl} />
              <ShareLinks url={url} title={article.title} />
              <AuthorBox author={article.author} />
            </div>
          </div>
        </div>
      </article>

      {books.length > 0 ? (
        <Section labelledBy="livros-citados-titulo">
          <h2 id="livros-citados-titulo" className="mb-8 text-[clamp(1.5rem,2.6vw,1.875rem)] font-semibold">
            Livros citados
          </h2>
          <BookShelf books={books} />
        </Section>
      ) : null}

      <Section labelledBy="newsletter-titulo">
        <NewsletterSignup
          titleId="newsletter-titulo"
          action={subscribeAction}
          enabled={newsletterEnabled}
          source={`artigo:${article.slug}`}
        />
      </Section>

      {related.length > 0 ? (
        <Section labelledBy="relacionados-titulo" tone="deep">
          <h2 id="relacionados-titulo" className="mb-8 text-[clamp(1.5rem,2.6vw,1.875rem)] font-semibold">
            Continue lendo
          </h2>
          <ArticleGrid articles={related} />
        </Section>
      ) : null}

      {preview ? null : (
        <JsonLd
          data={[
            articleJsonLd(site, {
              url,
              title: article.title,
              description: article.seo.description ?? article.excerpt,
              imageUrl: new URL(
                article.cover.image?.url ?? `${articleHref(article)}/opengraph-image`,
                site.url,
              ).toString(),
              publishedAt: article.publishedAt,
              modifiedAt: article.modifiedAt,
              authorName: article.author.name,
              section: article.category.name,
              keywords: article.tags.map((tag) => tag.name),
            }),
            ...(faq ? [faq] : []),
          ]}
        />
      )}
    </main>
  );
}

/** Ferramenta ligada ao artigo (S6): ex. a calculadora de 66 dias no fim do artigo do estudo. */
function ToolCallout({ articleSlug }: { articleSlug: string }) {
  const tool = toolForArticle(articleSlug);
  if (!tool || !canLink(toolHref(tool))) return null;
  return (
    <aside aria-label="Ferramenta grátis" className="mt-12 rounded-2xl border border-accent/40 bg-canvas-deep p-6">
      <p className="text-sm font-semibold tracking-[0.08em] text-accent uppercase">Ferramenta grátis</p>
      <p className="mt-2 text-xl font-semibold">{tool.name}</p>
      <p className="mt-2 text-ink-muted">{tool.description}</p>
      <p className="mt-4">
        <AppLink href={toolHref(tool)} className="font-semibold text-accent underline-offset-2 hover:underline">
          Calcular o meu dia 66 →
        </AppLink>
      </p>
    </aside>
  );
}
