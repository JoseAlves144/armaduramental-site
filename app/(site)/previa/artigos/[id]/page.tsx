import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Alert } from "@/components/ui/Alert";
import { relatedArticles, tableOfContents } from "@/features/blog";
import { citedBooks } from "@/features/books";
import { draftArticles, isTeamMember, repositories } from "@/services";
import { ArticleView } from "../../../blog/_components/ArticleView";

/**
 * Prévia de rascunho (S-22), aberta pelo botão "Prévia" do painel. Sempre dinâmica (lê os cookies) e só para
 * quem está logado no painel; para qualquer outra pessoa é 404. Nunca entra no Google nem no cache.
 */
export const metadata: Metadata = { title: "Prévia", robots: { index: false, follow: false } };

export default function PreviewPage({ params }: PageProps<"/previa/artigos/[id]">) {
  return (
    <Suspense fallback={<main id="conteudo" className="container-page flex-1 py-24" aria-busy="true" />}>
      <PreviewContent params={params} />
    </Suspense>
  );
}

async function PreviewContent({ params }: Pick<PageProps<"/previa/artigos/[id]">, "params">) {
  const [{ id }, requestHeaders] = await Promise.all([params, headers()]);
  if (!(await isTeamMember(requestHeaders))) notFound();
  const article = await draftArticles.getDraft(id);
  if (!article) notFound();
  const [all, books] = await Promise.all([repositories.articles.listArticles(), repositories.books.listBooks()]);
  return (
    <>
      <div className="container-page pt-6">
        <Alert tone="warning" title="Prévia do rascunho">
          Esta página só aparece para quem está logado no painel. Para publicar, volte ao painel e clique em Publicar.
        </Alert>
      </div>
      <ArticleView
        article={article}
        toc={tableOfContents(article.body)}
        related={relatedArticles(article, all)}
        books={citedBooks(article.bookSlugs, books)}
        preview
      />
    </>
  );
}
