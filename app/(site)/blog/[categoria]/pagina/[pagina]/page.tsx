import type { Metadata } from "next";
import { PAGE_SIZE } from "@/features/blog";
import { PLACEHOLDER_PARAM, withPlaceholder } from "@/lib/site/guards";
import { repositories } from "@/services";
import { CategoryPage, categoryMetadata } from "../../categoria-view";

export async function generateStaticParams() {
  const categories = await repositories.articles.listCategories();
  const params = categories.flatMap((c) =>
    Array.from({ length: Math.max(0, Math.ceil(c.articleCount / PAGE_SIZE) - 1) }, (_, i) => ({
      categoria: c.slug,
      pagina: String(i + 2),
    })),
  );
  return withPlaceholder(params, { categoria: PLACEHOLDER_PARAM, pagina: "2" });
}

export async function generateMetadata({ params }: PageProps<"/blog/[categoria]/pagina/[pagina]">): Promise<Metadata> {
  const { categoria, pagina } = await params;
  return categoryMetadata(categoria, Number(pagina));
}

export default async function Page({ params }: PageProps<"/blog/[categoria]/pagina/[pagina]">) {
  const { categoria, pagina } = await params;
  return <CategoryPage slug={categoria} pagina={pagina} />;
}
