import type { Metadata } from "next";
import { articleHref, getArticlePage, listArticleParams } from "@/features/blog";
import { citedBooks } from "@/features/books";
import { PLACEHOLDER_PARAM, requireFullSite, withPlaceholder } from "@/lib/site/guards";
import { notFoundOrRedirect } from "@/lib/site/not-found-or-redirect";
import { findRedirect, repositories } from "@/services";
import { ArticleView } from "../../_components/ArticleView";

export async function generateStaticParams() {
  return withPlaceholder(await listArticleParams(repositories.articles), {
    categoria: PLACEHOLDER_PARAM,
    slug: PLACEHOLDER_PARAM,
  });
}

export async function generateMetadata({ params }: PageProps<"/blog/[categoria]/[slug]">): Promise<Metadata> {
  const { categoria, slug } = await params;
  const article = await repositories.articles.getArticle(categoria, slug);
  if (!article) return {};
  const title = article.seo.title ?? article.title;
  const description = article.seo.description ?? article.excerpt;
  return {
    title: { absolute: title.length <= 45 ? `${title} — Armadura Mental` : title },
    description,
    alternates: { canonical: articleHref(article) },
    authors: [{ name: article.author.name }],
    ...(article.seo.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: "article",
      title,
      description,
      url: articleHref(article),
      publishedTime: article.publishedAt,
      modifiedTime: article.modifiedAt,
      section: article.category.name,
      authors: [article.author.name],
      tags: article.tags.map((tag) => tag.name),
    },
  };
}

export default async function ArticlePage({ params }: PageProps<"/blog/[categoria]/[slug]">) {
  requireFullSite();
  const { categoria, slug } = await params;
  const [data, books] = await Promise.all([
    getArticlePage(repositories.articles, categoria, slug),
    repositories.books.listBooks(),
  ]);
  if (!data) return notFoundOrRedirect(`/blog/${categoria}/${slug}`, findRedirect);
  return (
    <ArticleView
      article={data.article}
      toc={data.toc}
      related={data.related}
      books={citedBooks(data.article.bookSlugs, books)}
    />
  );
}
