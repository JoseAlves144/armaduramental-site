import { Field, Input } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import type { SubmitAction } from "./NewsletterSignup";

/** Formulário de um campo de e-mail (ex.: pedido de exclusão de dados no /lgpd). HTML do servidor. */
export function EmailActionForm({
  id,
  action,
  label,
  submitLabel,
}: {
  id: string;
  action: SubmitAction;
  label: string;
  submitLabel: string;
}) {
  return (
    <form action={action} className="flex flex-wrap items-end gap-3">
      <Field id={id} label={label} className="min-w-[min(100%,260px)] flex-1">
        {({ id: inputId, describedBy, invalid }) => (
          <Input
            id={inputId}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={254}
            aria-describedby={describedBy}
            invalid={invalid}
          />
        )}
      </Field>
      <Button type="submit" size="lg" variant="secondary">
        {submitLabel}
      </Button>
    </form>
  );
}
