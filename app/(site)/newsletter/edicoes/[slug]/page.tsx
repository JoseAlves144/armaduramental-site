import type { Metadata } from "next";
import { AppLink } from "@/components/ui/AppLink";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Section } from "@/components/ui/Section";
import { ArticleBody } from "@/features/blog";
import {
  adjacentEditions,
  editionHref,
  editionLabel,
  EDITIONS_PATH,
  formatSentAt,
  NewsletterSignup,
} from "@/features/newsletter";
import { site } from "@/lib/site/config";
import { PLACEHOLDER_PARAM, requireFullSite, withPlaceholder } from "@/lib/site/guards";
import { notFoundOrRedirect } from "@/lib/site/not-found-or-redirect";
import { findRedirect, repositories } from "@/services";
import { subscribeAction } from "../../../_newsletter/actions";
import { newsletterEnabled } from "../../../_newsletter/deps";

export async function generateStaticParams() {
  const editions = await repositories.editions.listEditions();
  return withPlaceholder(
    editions.map((edition) => ({ slug: edition.slug })),
    { slug: PLACEHOLDER_PARAM },
  );
}

export async function generateMetadata({ params }: PageProps<"/newsletter/edicoes/[slug]">): Promise<Metadata> {
  const edition = await repositories.editions.getEdition((await params).slug);
  if (!edition) return {};
  return {
    title: `${edition.title} · ${editionLabel(edition)}`,
    description: edition.excerpt,
    alternates: { canonical: editionHref(edition) },
    openGraph: { type: "article", title: edition.title, description: edition.excerpt, url: editionHref(edition) },
  };
}

/** Uma carta do arquivo (S-45): o texto como foi enviado, navegação entre cartas e o convite para as próximas. */
export default async function EditionPage({ params }: PageProps<"/newsletter/edicoes/[slug]">) {
  requireFullSite();
  const { slug } = await params;
  const [edition, editions] = await Promise.all([
    repositories.editions.getEdition(slug),
    repositories.editions.listEditions(),
  ]);
  if (!edition) return notFoundOrRedirect(`${EDITIONS_PATH}/${slug}`, findRedirect);
  const { previous, next } = adjacentEditions(editions, slug);

  return (
    <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
      <article className="container-reading py-12 md:py-16">
        <Breadcrumb
          siteUrl={site.url}
          items={[
            { label: "Início", href: "/" },
            { label: "Newsletter", href: "/newsletter" },
            { label: "Cartas", href: EDITIONS_PATH },
            { label: editionLabel(edition) },
          ]}
        />
        <header className="mt-8">
          <p className="text-sm text-ink-muted">
            <span className="font-mono font-semibold text-accent">{editionLabel(edition)}</span> · enviada em{" "}
            <time dateTime={edition.sentAt}>{formatSentAt(edition.sentAt)}</time>
          </p>
          <h1 className="mt-3 text-[clamp(2rem,5vw,3rem)] leading-tight font-bold">{edition.title}</h1>
        </header>
        <div className="mt-10">
          <ArticleBody document={edition.body} />
        </div>
        {previous || next ? (
          <nav aria-label="Outras cartas" className="mt-14 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            {previous ? (
              <AppLink
                href={editionHref(previous)}
                className="group rounded-xl border border-line p-4 hover:border-accent"
              >
                <span className="text-sm text-ink-muted">← Carta anterior</span>
                <span className="mt-1 block font-semibold group-hover:text-accent">{previous.title}</span>
              </AppLink>
            ) : (
              <span />
            )}
            {next ? (
              <AppLink
                href={editionHref(next)}
                className="group rounded-xl border border-line p-4 text-right hover:border-accent"
              >
                <span className="text-sm text-ink-muted">Próxima carta →</span>
                <span className="mt-1 block font-semibold group-hover:text-accent">{next.title}</span>
              </AppLink>
            ) : null}
          </nav>
        ) : null}
      </article>
      <Section labelledBy="newsletter-titulo" tone="deep">
        <NewsletterSignup
          titleId="newsletter-titulo"
          heading="Receba as próximas no seu e-mail"
          action={subscribeAction}
          enabled={newsletterEnabled}
          source={`carta:${edition.slug}`}
        />
      </Section>
    </main>
  );
}
