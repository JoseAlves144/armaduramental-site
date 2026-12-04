import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getBlogListing } from "@/features/blog";
import { PLACEHOLDER_PARAM, requireFullSite, withPlaceholder } from "@/lib/site/guards";
import { repositories } from "@/services";
import { ListingView } from "../../_components/ListingView";

export async function generateStaticParams() {
  const data = await getBlogListing(repositories.articles, 1);
  const pages = Array.from({ length: Math.max(0, (data?.page.totalPages ?? 1) - 1) }, (_, i) => ({
    pagina: String(i + 2),
  }));
  return withPlaceholder(pages, { pagina: PLACEHOLDER_PARAM });
}

export async function generateMetadata({ params }: PageProps<"/blog/pagina/[pagina]">): Promise<Metadata> {
  const { pagina } = await params;
  return { title: `Blog — página ${pagina}`, alternates: { canonical: `/blog/pagina/${pagina}` } };
}

export default async function BlogPaginated({ params }: PageProps<"/blog/pagina/[pagina]">) {
  requireFullSite();
  const { pagina } = await params;
  if (pagina === "1") permanentRedirect("/blog");
  const data = /^\d+$/.test(pagina) ? await getBlogListing(repositories.articles, Number(pagina)) : null;
  if (!data) notFound();
  return (
    <ListingView
      title={`Blog — página ${data.page.page}`}
      breadcrumb={[
        { label: "Início", href: "/" },
        { label: "Blog", href: "/blog" },
        { label: `Página ${data.page.page}` },
      ]}
      page={data.page}
      categories={data.categories}
      basePath="/blog"
    />
  );
}
