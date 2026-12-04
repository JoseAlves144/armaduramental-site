import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Checkbox, Field, Input } from "@/components/ui/Field";

/**
 * Bloco de inscrição da newsletter (visual final). A inscrição de verdade (banco + double opt-in + entrega do
 * Protocolo) é a S3; até lá o formulário fica desabilitado e diz isso com clareza, em vez de fingir que envia.
 */
export function NewsletterSignup({ titleId, enabled = false }: { titleId: string; enabled?: boolean }) {
  return (
    <div className="rounded-lg border border-line bg-surface p-[clamp(28px,5vw,56px)]">
      <h2 id={titleId} className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-medium italic">
        Uma carta por semana. Um sistema por carta.
      </h2>
      <p className="mt-3 max-w-[60ch] text-ink-muted">
        Receba o Protocolo de 30 dias e, aos domingos, um método testado com a fonte. Sem spam e sem motivação vazia.
      </p>

      <form className="mt-7" aria-describedby={enabled ? undefined : "newsletter-status"}>
        <fieldset disabled={!enabled} className="grid gap-4">
          <div className="flex flex-wrap items-end gap-3">
            <Field id="newsletter-email" label="Seu melhor e-mail" className="min-w-[min(100%,260px)] flex-1">
              {({ id, describedBy, invalid }) => (
                <Input
                  id={id}
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="voce@email.com"
                  required
                  aria-describedby={describedBy}
                  invalid={invalid}
                />
              )}
            </Field>
            <Button type="submit" size="lg">
              Receber o protocolo
            </Button>
          </div>
          <Checkbox id="newsletter-consentimento" name="consentimento" required>
            Concordo em receber e-mails da Armadura Mental e li a Política de Privacidade. Posso sair quando quiser.
          </Checkbox>
        </fieldset>
      </form>

      {enabled ? null : (
        <div id="newsletter-status" className="mt-5">
          <Alert tone="info">
            As inscrições abrem no lançamento do site. Enquanto isso, o Protocolo de 30 dias está no link da bio do
            @armaduramental.
          </Alert>
        </div>
      )}
    </div>
  );
}
