import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { attributeTag } from "@/types/attribute";
import { categoryHref, getCategoryListing, pageHref } from "@/features/blog";
import { requireFullSite } from "@/lib/site/guards";
import { notFoundOrRedirect } from "@/lib/site/not-found-or-redirect";
import { findRedirect, repositories } from "@/services";
import { ListingView } from "../_components/ListingView";

/** Lógica comum de /blog/[categoria] e /blog/[categoria]/pagina/[pagina]. */
export async function categoryMetadata(slug: string, pageNumber: number): Promise<Metadata> {
  const data = await getCategoryListing(repositories.articles, slug, pageNumber);
  if (!data) return {};
  const suffix = pageNumber > 1 ? ` — página ${pageNumber}` : "";
  return {
    title: `${data.category.name}${suffix}`,
    description: data.category.description,
    alternates: { canonical: pageHref(categoryHref(data.category), pageNumber) },
    // Categoria com 1 artigo existe (links não quebram), mas fica fora do Google até ter 2 (doc 02).
    ...(data.indexable ? {} : { robots: { index: false, follow: true } }),
  };
}

/** `pagina` vazio = primeira página (/blog/[categoria]). */
export async function CategoryPage({ slug, pagina }: { slug: string; pagina: string }) {
  requireFullSite();
  if (pagina === "1") permanentRedirect(`/blog/${slug}`);
  const pageNumber = pagina === "" ? 1 : /^\d+$/.test(pagina) ? Number(pagina) : Number.NaN;
  const data = await getCategoryListing(repositories.articles, slug, pageNumber);
  if (!data) return notFoundOrRedirect(pagina ? `/blog/${slug}/pagina/${pagina}` : `/blog/${slug}`, findRedirect);
  const { category, page } = data;
  return (
    <ListingView
      title={page.page > 1 ? `${category.name} — página ${page.page}` : category.name}
      description={category.description ?? `Artigos que fortalecem ${attributeTag(category.attribute)}`}
      breadcrumb={[
        { label: "Início", href: "/" },
        { label: "Blog", href: "/blog" },
        page.page > 1 ? { label: category.name, href: categoryHref(category) } : { label: category.name },
        ...(page.page > 1 ? [{ label: `Página ${page.page}` }] : []),
      ]}
      page={page}
      categories={data.categories}
      basePath={categoryHref(category)}
    />
  );
}
