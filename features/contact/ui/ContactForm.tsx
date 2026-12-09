import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { Field, Input, Select, Textarea } from "@/components/ui/Field";
import { CONTACT_LIMITS, CONTACT_SUBJECTS } from "../domain/contact";

interface ContactFormProps {
  action: (formData: FormData) => Promise<void>;
}

/**
 * Formulário de contato (S-39). HTML puro do servidor, sem JavaScript próprio: depois do envio, a pessoa vai
 * para /aviso/[codigo]. Anti-spam sem captcha: campo-isca invisível + limite por origem no servidor.
 * Base legal (LGPD): os dados servem só para responder (art. 7º, V e IX); por isso não há caixa de
 * consentimento, só o aviso de uso.
 */
export function ContactForm({ action }: ContactFormProps) {
  return (
    <form action={action} className="grid gap-5">
      <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="contato-site">Deixe em branco</label>
        <input id="contato-site" name="site" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contato-nome" label="Seu nome">
          {({ id, describedBy }) => (
            <Input
              id={id}
              name="nome"
              autoComplete="name"
              required
              maxLength={CONTACT_LIMITS.nameMax}
              aria-describedby={describedBy}
            />
          )}
        </Field>
        <Field id="contato-email" label="Seu e-mail">
          {({ id, describedBy }) => (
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
            />
          )}
        </Field>
      </div>

      <Field id="contato-assunto" label="Assunto">
        {({ id, describedBy }) => (
          <Select id={id} name="assunto" required defaultValue="" aria-describedby={describedBy}>
            <option value="" disabled>
              Escolha um assunto
            </option>
            {Object.entries(CONTACT_SUBJECTS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        )}
      </Field>

      <Field
        id="contato-mensagem"
        label="Mensagem"
        hint={`Entre ${CONTACT_LIMITS.messageMin} e ${CONTACT_LIMITS.messageMax} caracteres.`}
      >
        {({ id, describedBy }) => (
          <Textarea
            id={id}
            name="mensagem"
            rows={7}
            required
            minLength={CONTACT_LIMITS.messageMin}
            maxLength={CONTACT_LIMITS.messageMax}
            aria-describedby={describedBy}
          />
        )}
      </Field>

      <p className="text-sm text-ink-muted">
        Usamos seu nome e e-mail só para responder. A mensagem é apagada em até 12 meses. Detalhes na{" "}
        <AppLink href="/politica-de-privacidade" className="underline underline-offset-2 hover:text-ink">
          Política de Privacidade
        </AppLink>
        .
      </p>
      <div>
        <Button type="submit" size="lg">
          Enviar mensagem
        </Button>
      </div>
    </form>
  );
}
