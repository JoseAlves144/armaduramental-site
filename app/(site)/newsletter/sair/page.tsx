import type { Metadata } from "next";
import { requireFullSite } from "@/lib/site/guards";
import { unsubscribeAction } from "../../_newsletter/actions";
import { TokenPage } from "../../_newsletter/TokenPage";

export const metadata: Metadata = { title: "Sair da lista", robots: { index: false, follow: false } };

/** Descadastro em um clique, sem login e sem perguntas. */
export default function UnsubscribePage({ searchParams }: PageProps<"/newsletter/sair">) {
  requireFullSite();
  return (
    <TokenPage
      title="Sair da lista"
      lead="Sem ressentimento. Confirme e você sai de todas as listas (carta semanal e app) na hora."
      searchParams={searchParams}
      action={unsubscribeAction}
      submitLabel="Sair da lista"
      variant="secondary"
    />
  );
}
