import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/ui/cn";
import { formatLongDate, formatShortDate, formatWeekday, HABIT_STUDY, type HabitPlan } from "../domain/habit-plan";

const MILESTONE_LABEL: Record<number, string> = {
  7: "Primeira semana",
  21: "Três semanas (o mito dos 21 dias)",
  30: "Um mês",
  66: "Mediana do estudo",
};

/**
 * Resultado: o dia 66, a faixa real do estudo, os marcos e o calendário de 66 dias para imprimir e marcar.
 * Imprimir/salvar em PDF usa o menu do navegador (sem JavaScript); cabeçalho, rodapé e formulário somem na impressão.
 */
export function HabitPlanResult({ plan, calendarHref }: { plan: HabitPlan; calendarHref: string }) {
  return (
    <section aria-labelledby="resultado-titulo" className="mt-12 grid gap-10">
      <div className="rounded-2xl border border-accent/40 bg-canvas-deep p-6 md:p-8 print:border-ink print:bg-transparent">
        <p className="text-sm font-semibold tracking-[0.08em] text-accent uppercase">Seu plano</p>
        <h2 id="resultado-titulo" className="mt-2 text-[clamp(1.5rem,3.5vw,2.25rem)] leading-tight font-bold">
          Dia 66 de “{plan.habit}”: {formatLongDate(plan.medianDate)}
        </h2>
        <p className="mt-4 max-w-[62ch] text-ink-muted">
          Começando em {formatLongDate(plan.start)}. No estudo, essa foi a <strong className="text-ink">mediana</strong>
          : metade das pessoas chegou antes, metade depois. A faixa foi de {HABIT_STUDY.minDays} a {HABIT_STUDY.maxDays}{" "}
          dias, ou seja, de {formatLongDate(plan.rangeStart)} a {formatLongDate(plan.rangeEnd)}. Use a data como marco,
          não como prazo.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 print:hidden">
          <a href={calendarHref} download="plano-66-dias.ics" className={buttonClasses({ size: "lg" })}>
            Adicionar à agenda
          </a>
          <a href="#calendario" className={buttonClasses({ variant: "secondary", size: "lg" })}>
            Ver o calendário
          </a>
        </div>
        <p className="mt-3 text-sm text-ink-muted print:hidden">
          A agenda recebe lembretes nos dias 7, 21, 30 e 66, às 9h.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold">Marcos</h3>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {plan.milestones.map((milestone) => (
            <li key={milestone.day} className="rounded-xl border border-line bg-surface p-4">
              <p className="font-mono text-sm text-accent">Dia {milestone.day}</p>
              <p className="mt-1 font-semibold">{formatLongDate(milestone.date)}</p>
              <p className="mt-1 text-sm text-ink-muted">{MILESTONE_LABEL[milestone.day]}</p>
            </li>
          ))}
        </ol>
      </div>

      <div id="calendario" className="scroll-mt-24">
        <h3 className="text-xl font-semibold">Calendário de 66 dias</h3>
        <p className="mt-2 text-ink-muted print:hidden">
          Para imprimir ou salvar em PDF, use o menu do navegador (no computador, Ctrl+P; no celular, Compartilhar e
          depois Imprimir). Marque um X em cada dia cumprido.
        </p>
        <ol className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6 md:grid-cols-7 print:grid-cols-7 print:gap-1">
          {plan.days.map((day) => (
            <li
              key={day.day}
              className={cn(
                "flex min-h-18 break-inside-avoid flex-col justify-between rounded-lg border p-2 text-sm",
                day.milestone ? "border-accent bg-canvas-deep" : "border-line bg-surface",
                "print:min-h-14 print:bg-transparent",
              )}
            >
              <span className="font-mono font-semibold">
                <span className="sr-only">Dia </span>
                {day.day}
              </span>
              <span className="text-xs text-ink-muted">
                {formatWeekday(day.date)} {formatShortDate(day.date)}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-ink-muted">
          Falhou um dia? Volte no seguinte. No estudo, perder um dia isolado não comprometeu a formação do hábito.
        </p>
      </div>
    </section>
  );
}
