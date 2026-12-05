import type { Metadata } from "next";
import { Suspense } from "react";
import { Alert } from "@/components/ui/Alert";
import { buttonClasses } from "@/components/ui/Button";
import { MESSAGES } from "@/features/newsletter";
import { requireFullSite } from "@/lib/site/guards";
import { TextPage } from "../../_components/TextPage";

export const metadata: Metadata = { title: "Inscrição confirmada", robots: { index: false, follow: false } };

/**
 * Depois de confirmar: entrega o material na hora (o mesmo link assinado vai por e-mail). O token de download
 * chega no endereço; a rota de download confere assinatura, validade e se a inscrição está ativa.
 */
export default function ConfirmedPage({ searchParams }: PageProps<"/newsletter/confirmado">) {
  requireFullSite();
  return (
    <TextPage
      eyebrow="Newsletter"
      title="Inscrição confirmada. O Protocolo é seu."
      after={
        <Suspense fallback={<p aria-busy="true">Carregando…</p>}>
          <Download searchParams={searchParams} />
        </Suspense>
      }
    />
  );
}

async function Download({ searchParams }: Pick<PageProps<"/newsletter/confirmado">, "searchParams">) {
  const { d } = await searchParams;
  return (
    <div className="grid justify-items-start gap-6">
      <Alert tone="success">{MESSAGES.confirmed}</Alert>
      {typeof d === "string" && d.length > 0 ? (
        // <a> simples: é um arquivo servido por uma rota, não uma página para pré-carregar.
        <a
          href={`/materiais/protocolo-30-dias/baixar?token=${encodeURIComponent(d)}`}
          className={buttonClasses({ size: "lg" })}
        >
          Baixar o Protocolo (PDF)
        </a>
      ) : null}
      <p className="text-ink-muted">
        Comece pelo dia 1 hoje. Se falhar um dia, não recomece do zero: volte no dia seguinte.
      </p>
    </div>
  );
}
