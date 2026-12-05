import type { Metadata } from "next";
import { requireFullSite } from "@/lib/site/guards";
import { executeDeletionAction } from "../../_newsletter/actions";
import { TokenPage } from "../../_newsletter/TokenPage";

export const metadata: Metadata = { title: "Excluir meus dados", robots: { index: false, follow: false } };

/** Exclusão de dados confirmada por e-mail (LGPD, art. 18). */
export default function DeleteDataPage({ searchParams }: PageProps<"/lgpd/excluir">) {
  requireFullSite();
  return (
    <TokenPage
      title="Excluir meus dados"
      lead="Ao confirmar, seu e-mail é removido da newsletter e do provedor de envio. Esta ação não pode ser desfeita."
      searchParams={searchParams}
      action={executeDeletionAction}
      submitLabel="Excluir meus dados"
      variant="secondary"
    />
  );
}
