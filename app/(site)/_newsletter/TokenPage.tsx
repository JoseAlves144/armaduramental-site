import { Suspense } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import type { SubmitAction } from "@/features/newsletter";
import { TextPage } from "../_components/TextPage";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/**
 * Página aberta por um link de e-mail (confirmar, sair, excluir). Lê o token do endereço (dinâmico, dentro de
 * Suspense por causa do Cache Components) e mostra um botão. Nada acontece só por abrir o link: filtros de
 * spam e antivírus abrem os links dos e-mails sozinhos, e isso não pode confirmar nem apagar nada.
 */
export function TokenPage({
  title,
  lead,
  searchParams,
  action,
  submitLabel,
  variant,
}: {
  title: string;
  lead: string;
  searchParams: SearchParams;
  action: SubmitAction;
  submitLabel: string;
  variant?: "primary" | "secondary";
}) {
  return (
    <TextPage
      title={title}
      lead={lead}
      after={
        <Suspense fallback={<p aria-busy="true">Carregando…</p>}>
          <TokenForm searchParams={searchParams} action={action} submitLabel={submitLabel} variant={variant} />
        </Suspense>
      }
    />
  );
}

async function TokenForm({
  searchParams,
  action,
  submitLabel,
  variant,
}: {
  searchParams: SearchParams;
  action: SubmitAction;
  submitLabel: string;
  variant?: "primary" | "secondary";
}) {
  const { token } = await searchParams;
  if (typeof token !== "string" || token.length === 0) {
    return (
      <Alert tone="danger">
        Este link está incompleto. Abra de novo pelo botão do e-mail ou copie o endereço inteiro para o navegador.
      </Alert>
    );
  }
  return (
    <form action={action}>
      <input type="hidden" name="token" value={token} />
      <Button type="submit" size="lg" variant={variant}>
        {submitLabel}
      </Button>
    </form>
  );
}
