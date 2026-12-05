import { Alert } from "@/components/ui/Alert";
import { AppLink } from "@/components/ui/AppLink";
import { Checkbox, Field, Input } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";

/** Ação do servidor do formulário: valida, grava e redireciona para a página de aviso. */
export type SubmitAction = (formData: FormData) => Promise<void>;

interface NewsletterSignupProps {
  titleId: string;
  /** Ação do servidor (montada em app/). Sem ela, ou com `enabled` falso, o formulário aparece desabilitado. */
  action?: SubmitAction;
  enabled?: boolean;
  /** Onde a inscrição aconteceu: comece, home, newsletter, artigo:slug (mede o funil). */
  source?: string;
  heading?: string;
}

/**
 * Inscrição da newsletter com double opt-in (S-24/S-25). HTML puro do servidor, sem JavaScript próprio: o
 * formulário aparece na Home e em todo artigo, e qualquer componente interativo aqui pesaria no site inteiro
 * (medido na S3). Depois do envio, a pessoa vai para /aviso/[codigo].
 *
 * Anti-spam sem captcha: campo-isca invisível + limites no servidor + confirmação por e-mail.
 * O texto do consentimento é o mesmo gravado no ConsentRecord (domain/consent.ts).
 */
export function NewsletterSignup({
  titleId,
  action,
  enabled = false,
  source = "desconhecida",
  heading = "Uma carta por semana. Um sistema por carta.",
}: NewsletterSignupProps) {
  const open = enabled && Boolean(action);
  const prefix = `${titleId}-`;

  return (
    <div className="rounded-lg border border-line bg-surface p-[clamp(28px,5vw,56px)]">
      <h2 id={titleId} className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-medium italic">
        {heading}
      </h2>
      <p className="mt-3 max-w-[60ch] text-ink-muted">
        Receba o Protocolo de 30 dias e, aos domingos, um método testado com a fonte. Sem spam e sem motivação vazia.
      </p>

      <form action={open ? action : undefined} className="mt-7" aria-describedby={open ? undefined : `${prefix}status`}>
        <fieldset disabled={!open} className="grid gap-4">
          <input type="hidden" name="origem" value={source} />
          {/* Campo-isca: invisível para pessoas e leitores de tela. */}
          <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
            <label htmlFor={`${prefix}site`}>Deixe em branco</label>
            <input id={`${prefix}site`} name="site" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <Field id={`${prefix}email`} label="Seu melhor e-mail" className="min-w-[min(100%,260px)] flex-1">
              {({ id, describedBy, invalid }) => (
                <Input
                  id={id}
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="voce@email.com"
                  required
                  maxLength={254}
                  aria-describedby={describedBy}
                  invalid={invalid}
                />
              )}
            </Field>
            <Button type="submit" size="lg">
              Receber o protocolo
            </Button>
          </div>
          <Checkbox id={`${prefix}consentimento`} name="consentimento" required>
            Concordo em receber e-mails da Armadura Mental (o Protocolo de 30 dias e a carta semanal) e li a{" "}
            <AppLink href="/politica-de-privacidade" className="underline underline-offset-2 hover:text-ink">
              Política de Privacidade
            </AppLink>
            . Posso sair quando quiser.
          </Checkbox>
        </fieldset>
      </form>

      {open ? null : (
        <div id={`${prefix}status`} className="mt-5">
          <Alert tone="info">
            As inscrições abrem em breve. Enquanto isso, o Protocolo de 30 dias está no link da bio do @armaduramental.
          </Alert>
        </div>
      )}
    </div>
  );
}
