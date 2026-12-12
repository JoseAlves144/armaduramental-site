import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Field";
import { HABIT_LIMITS } from "../domain/habit-plan";

/**
 * Formulário da calculadora: GET comum para a própria página (sem JavaScript; o resultado fica no endereço e pode
 * ser compartilhado). O site não guarda o hábito nem a data.
 */
export function HabitCalculatorForm({
  action,
  habit,
  start,
  dateError,
}: {
  action: string;
  habit?: string;
  start: string;
  dateError?: string;
}) {
  return (
    <form
      action={action}
      method="get"
      className="grid gap-5 rounded-2xl border border-line bg-surface p-6 md:p-8 print:hidden"
    >
      <div className="grid gap-5 md:grid-cols-[1fr_auto]">
        <Field id="habito" label="Qual hábito?" hint="Opcional. Ex.: ler 10 páginas, caminhar 20 minutos.">
          {({ id, describedBy }) => (
            <Input
              id={id}
              name="habito"
              type="text"
              maxLength={HABIT_LIMITS.habitMax}
              defaultValue={habit}
              placeholder="meu novo hábito"
              autoComplete="off"
              aria-describedby={describedBy}
            />
          )}
        </Field>
        <Field id="inicio" label="Dia 1" error={dateError}>
          {({ id, describedBy, invalid }) => (
            <Input
              id={id}
              name="inicio"
              type="date"
              required
              defaultValue={start}
              aria-describedby={describedBy}
              invalid={invalid}
            />
          )}
        </Field>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg">
          Calcular meu dia 66
        </Button>
        <p className="text-sm text-ink-muted">Nada do que você escreve fica salvo no site.</p>
      </div>
    </form>
  );
}
