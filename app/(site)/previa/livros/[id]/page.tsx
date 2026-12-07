import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Alert } from "@/components/ui/Alert";
import { draftBooks, isTeamMember, repositories } from "@/services";
import { BookView } from "../../../biblioteca/_components/BookView";

/**
 * Prévia do rascunho de um livro, aberta pelo botão "Prévia" do painel. Mesmas regras da prévia de artigos:
 * dinâmica, só para quem está logado no painel (404 para os demais), fora do Google e do cache.
 */
export const metadata: Metadata = { title: "Prévia", robots: { index: false, follow: false } };

export default function BookPreviewPage({ params }: PageProps<"/previa/livros/[id]">) {
  return (
    <Suspense fallback={<main id="conteudo" className="container-page flex-1 py-24" aria-busy="true" />}>
      <PreviewContent params={params} />
    </Suspense>
  );
}

async function PreviewContent({ params }: Pick<PageProps<"/previa/livros/[id]">, "params">) {
  const [{ id }, requestHeaders] = await Promise.all([params, headers()]);
  if (!(await isTeamMember(requestHeaders))) notFound();
  const book = await draftBooks.getDraft(id);
  if (!book) notFound();
  const articles = await repositories.articles.listArticles();
  return (
    <>
      <div className="container-page pt-6">
        <Alert tone="warning" title="Prévia do rascunho">
          Esta página só aparece para quem está logado no painel. Para publicar, volte ao painel e clique em Publicar.
        </Alert>
      </div>
      <BookView
        book={book}
        citedBy={articles.filter((article) => article.bookSlugs?.includes(book.slug)).slice(0, 3)}
        preview
      />
    </>
  );
}
