import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ArticleGrid, getTagListing } from "@/features/blog";
import { site } from "@/lib/site/config";
import { PLACEHOLDER_PARAM, requireFullSite, withPlaceholder } from "@/lib/site/guards";
import { notFoundOrRedirect } from "@/lib/site/not-found-or-redirect";
import { findRedirect, repositories } from "@/services";

export async function generateStaticParams() {
  const [tags, articles] = await Promise.all([repositories.articles.listTags(), repositories.articles.listArticles()]);
  const used = tags.filter((tag) => articles.some((a) => a.tags?.some((t) => t.slug === tag.slug)));
  return withPlaceholder(
    used.map((tag) => ({ tag: tag.slug })),
    { tag: PLACEHOLDER_PARAM },
  );
}

export async function generateMetadata({ params }: PageProps<"/tags/[tag]">): Promise<Metadata> {
  const data = await getTagListing(repositories.articles, (await params).tag);
  if (!data) return {};
  return {
    title: `Tag: ${data.tag.name}`,
    alternates: { canonical: `/tags/${data.tag.slug}` },
    // Agrupamento transversal: só entra no Google com pelo menos 3 artigos (doc 02).
    ...(data.indexable ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function TagPage({ params }: PageProps<"/tags/[tag]">) {
  requireFullSite();
  const { tag } = await params;
  const data = await getTagListing(repositories.articles, tag);
  if (!data) return notFoundOrRedirect(`/tags/${tag}`, findRedirect);
  return (
    <main id="conteudo" className="container-page flex-1 py-12 md:py-16">
      <Breadcrumb
        siteUrl={site.url}
        items={[{ label: "Início", href: "/" }, { label: "Blog", href: "/blog" }, { label: data.tag.name }]}
      />
      <h1 className="mt-6 text-[clamp(2rem,5vw,3.25rem)] font-bold">{data.tag.name}</h1>
      <p className="mt-4 text-ink-muted">
        {data.articles.length} {data.articles.length === 1 ? "artigo" : "artigos"} com este tema.
      </p>
      <div className="mt-10">
        <ArticleGrid articles={data.articles} />
      </div>
    </main>
  );
}
