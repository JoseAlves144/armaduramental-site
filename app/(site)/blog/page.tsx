import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogListing } from "@/features/blog";
import { requireFullSite } from "@/lib/site/guards";
import { repositories } from "@/services";
import { ListingView } from "./_components/ListingView";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Artigos sobre hábitos, disciplina e estudo, com base na ciência do comportamento e fonte em cada afirmação.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  requireFullSite();
  const data = await getBlogListing(repositories.articles, 1);
  if (!data) notFound();
  return (
    <ListingView
      title="Blog"
      description="Ciência do comportamento transformada em sistemas práticos. Um artigo novo por semana."
      breadcrumb={[{ label: "Início", href: "/" }, { label: "Blog" }]}
      page={data.page}
      categories={data.categories}
      basePath="/blog"
    />
  );
}
