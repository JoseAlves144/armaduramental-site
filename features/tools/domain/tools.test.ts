import { describe, expect, it } from "vitest";
import { escapeIcsText, foldIcsLine, habitCalendarFile } from "./calendar-file";
import {
  cleanHabit,
  dayDate,
  formatLongDate,
  formatShortDate,
  habitPlan,
  parseHabitInput,
  planQuery,
  todayInBrazil,
} from "./habit-plan";
import { toolForArticle, toolHref, TOOLS } from "./tools";

const NOW = new Date("2026-12-12T15:00:00Z");

describe("calculadora 66 dias", () => {
  it("conta o dia de início como dia 1", () => {
    expect(dayDate("2026-12-12", 1)).toBe("2026-12-12");
    expect(dayDate("2026-12-12", 66)).toBe("2027-02-15");
  });

  it("monta o plano com a mediana, a faixa do estudo e os marcos", () => {
    const plan = habitPlan({ habit: "ler 10 páginas", start: "2027-01-01" });
    expect(plan.medianDate).toBe("2027-03-07");
    expect(plan.rangeStart).toBe("2027-01-18");
    expect(plan.rangeEnd).toBe("2027-09-11");
    expect(plan.milestones.map((m) => m.day)).toEqual([7, 21, 30, 66]);
    expect(plan.days).toHaveLength(66);
    expect(plan.days.filter((d) => d.milestone).map((d) => d.day)).toEqual([7, 21, 30, 66]);
    expect(plan.days.at(-1)?.date).toBe(plan.medianDate);
  });

  it("atravessa anos bissextos sem pular dia", () => {
    expect(dayDate("2028-02-28", 2)).toBe("2028-02-29");
    expect(dayDate("2028-02-28", 3)).toBe("2028-03-01");
  });

  it("aceita só datas reais dentro da janela (1 ano atrás, 2 à frente)", () => {
    expect(parseHabitInput({ start: "2026-12-12", habit: "  correr\n" }, NOW)).toEqual({
      habit: "correr",
      start: "2026-12-12",
    });
    expect(parseHabitInput({ start: "2025-01-01" }, NOW)?.habit).toBe("meu novo hábito");
    for (const start of ["2026-02-30", "12/12/2026", "", "2024-12-31", "2029-01-01", undefined, ["2026-12-12"]]) {
      expect(parseHabitInput({ start }, NOW)).toBeNull();
    }
  });

  it("limpa o nome do hábito (controle, espaços, tamanho)", () => {
    expect(cleanHabit("a\u0000b   c")).toBe("a b c");
    expect(cleanHabit("x".repeat(80))).toHaveLength(60);
    expect(cleanHabit(42)).toBe("");
  });

  it("usa o dia do Brasil, não o do servidor", () => {
    expect(todayInBrazil(new Date("2026-12-13T02:00:00Z"))).toBe("2026-12-12");
  });

  it("formata datas em português", () => {
    expect(formatLongDate("2027-02-15")).toBe("15 de fevereiro de 2027");
    expect(formatShortDate("2027-02-15")).toBe("15/02");
    expect(planQuery({ habit: "ler & meditar", start: "2027-01-01" })).toBe("habito=ler+%26+meditar&inicio=2027-01-01");
  });
});

describe("arquivo de agenda (.ics)", () => {
  it("escapa o texto e dobra linhas longas sem quebrar acentos", () => {
    expect(escapeIcsText("a;b,c\\d\ne")).toBe("a\\;b\\,c\\\\d\\ne");
    const folded = foldIcsLine(`SUMMARY:${"ç".repeat(60)}`);
    for (const line of folded.split("\r\n")) expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
    expect(folded.replace(/\r\n /g, "")).toBe(`SUMMARY:${"ç".repeat(60)}`);
  });

  it("gera um evento de dia inteiro com lembrete para cada marco", () => {
    const ics = habitCalendarFile(
      { habit: "ler, todo dia", start: "2026-12-12" },
      { url: "https://exemplo.com/ferramentas/66-dias?x=1", now: NOW, domain: "exemplo.com" },
    );
    expect(ics.startsWith("BEGIN:VCALENDAR\r\nVERSION:2.0\r\n")).toBe(true);
    expect(ics.endsWith("END:VCALENDAR\r\n")).toBe(true);
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(4);
    expect(ics.match(/BEGIN:VALARM/g)).toHaveLength(4);
    expect(ics).toContain("DTSTART;VALUE=DATE:20270215\r\nDTEND;VALUE=DATE:20270216");
    expect(ics).toContain("SUMMARY:Dia 66: ler\\, todo dia");
    expect(ics).toContain("DTSTAMP:20261212T150000Z");
  });
});

describe("registro de ferramentas", () => {
  it("liga a calculadora ao artigo dos 66 dias", () => {
    expect(toolForArticle("quanto-tempo-leva-para-formar-um-habito")?.slug).toBe("66-dias");
    expect(toolForArticle("outro")).toBeUndefined();
    expect(toolForArticle("pensamento-positivo-atrapalha-metodo-woop")?.slug).toBe("mural-do-plano");
    expect(TOOLS.map(toolHref)).toEqual(["/ferramentas/66-dias", "/ferramentas/mural-do-plano"]);
    expect(TOOLS.every((tool) => tool.cta.endsWith("→"))).toBe(true);
  });
});
