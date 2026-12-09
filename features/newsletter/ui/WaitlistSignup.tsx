import { Alert } from "@/components/ui/Alert";
import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { Checkbox, Field, Input } from "@/components/ui/Field";
import type { SubmitAction } from "./NewsletterSignup";

interface WaitlistSignupProps {
  titleId: string;
  action?: SubmitAction;
  enabled?: boolean;
  source?: string;
}

/**
 * Lista do app (S-38): a mesma inscrição da newsletter (double opt-in, consentimento gravado, anti-spam), na
 * lista "app". HTML puro do servidor, sem JavaScript próprio. O texto do consentimento é o de APP_CONSENT.
 * O beta é um teste fechado da Google Play, que convida pelo e-mail da conta Google: daí o aviso no campo.
 */
export function WaitlistSignup({ titleId, action, enabled = false, source = "aplicativo" }: WaitlistSignupProps) {
  const open = enabled && Boolean(action);
  const prefix = `${titleId}-`;

  return (
    <div className="rounded-lg border border-line bg-surface p-[clamp(28px,5vw,56px)]">
      <h2 id={titleId} className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-medium italic">
        Entre na lista do app.
      </h2>
      <p className="mt-3 max-w-[60ch] text-ink-muted">
        Avisamos quando o Armadura Mental chegar à Google Play. Quer testar antes? Marque a caixa do beta.
      </p>

      <form action={open ? action : undefined} className="mt-7" aria-describedby={open ? undefined : `${prefix}status`}>
        <fieldset disabled={!open} className="grid gap-4">
          <input type="hidden" name="lista" value="app" />
          <input type="hidden" name="origem" value={source} />
          <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
            <label htmlFor={`${prefix}site`}>Deixe em branco</label>
            <input id={`${prefix}site`} name="site" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <Field
              id={`${prefix}email`}
              label="Seu e-mail"
              hint="Para o beta, use o e-mail da sua conta Google (o do celular Android)."
              className="min-w-[min(100%,260px)] flex-1"
            >
              {({ id, describedBy, invalid }) => (
                <Input
                  id={id}
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="voce@gmail.com"
                  required
                  maxLength={254}
                  aria-describedby={describedBy}
                  invalid={invalid}
                />
              )}
            </Field>
            <Button type="submit" size="lg">
              Entrar na lista
            </Button>
          </div>
          <Checkbox id={`${prefix}beta`} name="beta">
            Quero testar o beta antes do lançamento (Android).
          </Checkbox>
          <Checkbox id={`${prefix}consentimento`} name="consentimento" required>
            Concordo em receber e-mails da Armadura Mental sobre o aplicativo (o aviso de lançamento e, se eu pedir, o
            convite para o beta) e li a{" "}
            <AppLink href="/politica-de-privacidade" className="underline underline-offset-2 hover:text-ink">
              Política de Privacidade
            </AppLink>
            . Posso sair quando quiser.
          </Checkbox>
        </fieldset>
      </form>

      {open ? null : (
        <div id={`${prefix}status`} className="mt-5">
          <Alert tone="info">A lista do app abre em breve.</Alert>
        </div>
      )}
    </div>
  );
}
