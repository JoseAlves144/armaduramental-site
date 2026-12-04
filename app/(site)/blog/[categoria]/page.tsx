import type { Metadata } from "next";
import { PLACEHOLDER_PARAM, withPlaceholder } from "@/lib/site/guards";
import { repositories } from "@/services";
import { CategoryPage, categoryMetadata } from "./categoria-view";

export async function generateStaticParams() {
  const categories = await repositories.articles.listCategories();
  return withPlaceholder(
    categories.filter((c) => c.articleCount > 0).map((c) => ({ categoria: c.slug })),
    { categoria: PLACEHOLDER_PARAM },
  );
}

export async function generateMetadata({ params }: PageProps<"/blog/[categoria]">): Promise<Metadata> {
  return categoryMetadata((await params).categoria, 1);
}

export default async function Page({ params }: PageProps<"/blog/[categoria]">) {
  return <CategoryPage slug={(await params).categoria} pagina="" />;
}
