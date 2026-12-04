import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Pagination } from "@/components/ui/Pagination";
import { EmptyState } from "@/components/ui/Section";
import {
  ArticleGrid,
  CategoryChips,
  pageHref,
  type ArticleSummary,
  type CategoryDetail,
  type Page,
} from "@/features/blog";
import type { BreadcrumbItem } from "@/lib/seo/json-ld";
import { site } from "@/lib/site/config";

/** Visão comum de /blog, /blog/[categoria] e suas páginas seguintes. */
export function ListingView({
  title,
  description,
  breadcrumb,
  page,
  categories,
  basePath,
}: {
  title: string;
  description?: string;
  breadcrumb: BreadcrumbItem[];
  page: Page<ArticleSummary>;
  categories: CategoryDetail[];
  basePath: string;
}) {
  return (
    <main id="conteudo" className="container-page flex-1 py-12 md:py-16">
      <Breadcrumb siteUrl={site.url} items={breadcrumb} />
      <h1 className="mt-6 text-[clamp(2rem,5vw,3.25rem)] font-bold">{title}</h1>
      {description ? <p className="mt-4 max-w-[60ch] text-lg text-ink-muted">{description}</p> : null}
      {categories.length > 0 ? (
        <div className="mt-8">
          <h2 className="sr-only">Categorias</h2>
          <CategoryChips categories={categories} />
        </div>
      ) : null}
      <div className="mt-10">
        {page.items.length > 0 ? (
          <ArticleGrid articles={page.items} />
        ) : (
          <EmptyState title="Nenhum artigo publicado ainda">O primeiro sai no próximo domingo.</EmptyState>
        )}
      </div>
      <div className="mt-12">
        <Pagination page={page.page} totalPages={page.totalPages} hrefFor={(n) => pageHref(basePath, n)} />
      </div>
    </main>
  );
}
