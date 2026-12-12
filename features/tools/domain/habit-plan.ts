/**
 * Calculadora "66 dias" (S-43). Regras puras sobre o estudo E1 (Lally et al., 2010), nos limites dele:
 * 66 dias é a MEDIANA do tempo até o hábito ficar automático; a faixa observada foi de 18 a 254 dias.
 * Datas são dias de calendário (AAAA-MM-DD), calculadas em UTC para não depender do fuso do servidor.
 */
export const HABIT_STUDY = {
  referenceId: "E1",
  medianDays: 66,
  minDays: 18,
  maxDays: 254,
  participants: 96,
  analyzed: 82,
} as const;

/** Marcos do calendário: a primeira semana, três semanas (o mito dos 21 dias), um mês e a mediana. */
export const MILESTONE_DAYS = [7, 21, 30, 66] as const;

export const HABIT_LIMITS = { habitMax: 60, maxYearsAhead: 2, maxYearsBack: 1 } as const;

const DAY_MS = 86_400_000;
const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
// Caracteres de controle, removidos do nome do hábito.
const CONTROL = /[\u0000-\u001F\u007F]/g;

export interface HabitInput {
  habit: string;
  /** Dia 1 (AAAA-MM-DD). */
  start: string;
}

export interface PlanDay {
  /** 1 a 66. */
  day: number;
  date: string;
  milestone: boolean;
}

export interface HabitPlan extends HabitInput {
  /** Data da mediana (dia 66). */
  medianDate: string;
  /** Primeiro e último dia da faixa observada no estudo (dia 18 e dia 254). */
  rangeStart: string;
  rangeEnd: string;
  milestones: { day: number; date: string }[];
  days: PlanDay[];
}

function toTime(iso: string): number | null {
  const match = ISO_DATE.exec(iso);
  if (!match) return null;
  const [, y, m, d] = match.map(Number);
  const time = Date.UTC(y!, m! - 1, d!);
  // Rejeita datas que o JavaScript "conserta" sozinho (ex.: 2026-02-30 → 2 de março).
  return new Date(time).toISOString().slice(0, 10) === iso ? time : null;
}

function fromTime(time: number): string {
  return new Date(time).toISOString().slice(0, 10);
}

/** Dia N do plano, sendo o dia 1 a data de início. */
export function dayDate(start: string, day: number): string {
  const time = toTime(start);
  if (time === null) throw new Error(`Data inválida: ${start}`);
  return fromTime(time + (day - 1) * DAY_MS);
}

/** Hoje no Brasil (AAAA-MM-DD): o dia 1 padrão do formulário. */
export function todayInBrazil(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(now);
}

export function cleanHabit(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw.replace(CONTROL, " ").replace(/\s+/g, " ").trim().slice(0, HABIT_LIMITS.habitMax).trim();
}

/**
 * Lê o formulário. Sem data válida, `null` (a página mostra só o formulário). O hábito é opcional: vazio vira
 * "meu novo hábito". A data pode ir até 1 ano para trás (quem já começou) e 2 anos para frente.
 */
export function parseHabitInput(raw: { habit?: unknown; start?: unknown }, now: Date): HabitInput | null {
  const start = typeof raw.start === "string" ? raw.start.trim() : "";
  const time = toTime(start);
  if (time === null) return null;
  const today = toTime(todayInBrazil(now))!;
  const back = Date.UTC(new Date(today).getUTCFullYear() - HABIT_LIMITS.maxYearsBack, 0, 1);
  const ahead = Date.UTC(new Date(today).getUTCFullYear() + HABIT_LIMITS.maxYearsAhead, 11, 31);
  if (time < back || time > ahead) return null;
  return { habit: cleanHabit(raw.habit) || "meu novo hábito", start };
}

export function habitPlan(input: HabitInput): HabitPlan {
  const milestones = MILESTONE_DAYS.map((day) => ({ day, date: dayDate(input.start, day) }));
  return {
    ...input,
    medianDate: dayDate(input.start, HABIT_STUDY.medianDays),
    rangeStart: dayDate(input.start, HABIT_STUDY.minDays),
    rangeEnd: dayDate(input.start, HABIT_STUDY.maxDays),
    milestones,
    days: Array.from({ length: HABIT_STUDY.medianDays }, (_, index) => {
      const day = index + 1;
      return { day, date: dayDate(input.start, day), milestone: (MILESTONE_DAYS as readonly number[]).includes(day) };
    }),
  };
}

/** "6 de fevereiro de 2027". */
export function formatLongDate(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(toTime(iso) ?? 0),
  );
}

/** "06/02". */
export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", timeZone: "UTC" }).format(
    new Date(toTime(iso) ?? 0),
  );
}

/** "sáb." */
export function formatWeekday(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", { weekday: "short", timeZone: "UTC" }).format(new Date(toTime(iso) ?? 0));
}

/** Endereço da própria calculadora com o plano preenchido (para compartilhar e para o arquivo de agenda). */
export function planQuery(input: HabitInput): string {
  return new URLSearchParams({ habito: input.habit, inicio: input.start }).toString();
}
