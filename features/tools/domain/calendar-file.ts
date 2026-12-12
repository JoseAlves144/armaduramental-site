import { HABIT_STUDY, MILESTONE_DAYS, dayDate, type HabitInput } from "./habit-plan";

/**
 * Arquivo de agenda (.ics, RFC 5545) com os marcos do plano: eventos de dia inteiro com lembrete às 9h.
 * Funciona no Google Agenda, no Outlook e no calendário do celular. Nada é salvo no site.
 */
const MILESTONE_TEXT: Record<number, { title: string; description: string }> = {
  7: {
    title: "Dia 7",
    description: "Primeira semana. Se falhou um dia, só volte amanhã: um dia isolado não desfaz o hábito.",
  },
  21: {
    title: "Dia 21",
    description: "Três semanas. Os 21 dias são um mito: siga, o hábito ainda está se formando.",
  },
  30: { title: "Dia 30", description: "Um mês. Confira o que ficou mais fácil desde o dia 1." },
  66: {
    title: "Dia 66",
    description: `A mediana do estudo (Lally et al., 2010). Para alguns foi antes, para outros depois: a faixa foi de ${HABIT_STUDY.minDays} a ${HABIT_STUDY.maxDays} dias.`,
  },
};

/** Escapa texto do iCalendar: barra invertida, ponto e vírgula, vírgula e quebras de linha. */
export function escapeIcsText(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

/** Dobra linhas com mais de 75 bytes (UTF-8), sem cortar um caractere ao meio. */
export function foldIcsLine(line: string): string {
  const encoder = new TextEncoder();
  const parts: string[] = [];
  let current = "";
  let bytes = 0;
  for (const char of line) {
    const size = encoder.encode(char).length;
    const limit = parts.length === 0 ? 75 : 74; // as linhas seguintes começam com um espaço
    if (bytes + size > limit) {
      parts.push(current);
      current = "";
      bytes = 0;
    }
    current += char;
    bytes += size;
  }
  parts.push(current);
  return parts.join("\r\n ");
}

const compact = (iso: string) => iso.replaceAll("-", "");

export function habitCalendarFile(input: HabitInput, options: { url: string; now: Date; domain: string }): string {
  const stamp = options.now
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Armadura Mental//Calculadora 66 dias//PT-BR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    ...MILESTONE_DAYS.flatMap((day) => {
      const date = dayDate(input.start, day);
      const next = dayDate(input.start, day + 1);
      const text = MILESTONE_TEXT[day]!;
      const summary = `${text.title}: ${input.habit}`;
      return [
        "BEGIN:VEVENT",
        `UID:${compact(input.start)}-dia-${day}-${compact(date)}@${options.domain}`,
        `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${compact(date)}`,
        `DTEND;VALUE=DATE:${compact(next)}`,
        `SUMMARY:${escapeIcsText(summary)}`,
        `DESCRIPTION:${escapeIcsText(`${text.description}\n\nSeu plano: ${options.url}`)}`,
        "TRANSP:TRANSPARENT",
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        `DESCRIPTION:${escapeIcsText(summary)}`,
        "TRIGGER:PT9H",
        "END:VALARM",
        "END:VEVENT",
      ];
    }),
    "END:VCALENDAR",
  ];
  return lines.map(foldIcsLine).join("\r\n") + "\r\n";
}
