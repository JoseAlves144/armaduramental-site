import type { Metadata } from "next";
import { requireFullSite } from "@/lib/site/guards";
import { confirmAction } from "../../_newsletter/actions";
import { TokenPage } from "../../_newsletter/TokenPage";

export const metadata: Metadata = { title: "Confirmar inscrição", robots: { index: false, follow: false } };

/** Double opt-in (S-25): a inscrição só vale depois deste clique. */
export default function ConfirmPage({ searchParams }: PageProps<"/newsletter/confirmar">) {
  requireFullSite();
  return (
    <TokenPage
      title="Falta um clique."
      lead="Confirme que este e-mail é seu. Na carta semanal, o Protocolo de 30 dias é liberado na hora; na lista do app, você passa a receber o aviso de lançamento."
      searchParams={searchParams}
      action={confirmAction}
      submitLabel="Confirmar inscrição"
    />
  );
}
