import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import tokensJson from "@/styles/tokens.json";
import { contrastRatio, generateTokensCss, validateTokens, type DesignTokens } from "./generate";

const tokens = tokensJson as unknown as DesignTokens;
const color = (name: string) => tokens.color[name].$value;

describe("tokens da marca", () => {
  it("mantém as cores idênticas às do app Android (Color.kt)", () => {
    expect({
      night: color("night"),
      midnight: color("midnight"),
      steel: color("steel"),
      mist: color("mist"),
      ivory: color("ivory"),
      gold: color("gold"),
      aether: color("aether"),
    }).toEqual({
      night: "#0B0E17",
      midnight: "#121726",
      steel: "#283050",
      mist: "#8A93B0",
      ivory: "#F2F4FA",
      gold: "#E8B95A",
      aether: "#3DD9C1",
    });
  });

  it.each([
    ["ivory", "night"],
    ["mist", "night"],
    ["gold", "night"],
    ["mist", "midnight"],
    ["night", "gold"], // texto do botão primário
    ["night", "ivory"], // tema claro de leitura
  ])("texto %s sobre %s passa WCAG AA (>= 4.5:1)", (fg, bg) => {
    expect(contrastRatio(color(fg), color(bg))).toBeGreaterThanOrEqual(4.5);
  });

  it("o CSS versionado está em dia com o JSON", () => {
    const committed = readFileSync("styles/tokens.css", "utf8").replace(/\r\n/g, "\n");
    expect(committed).toBe(generateTokensCss(tokens));
  });

  it("remove a paleta padrão do Tailwind para só existirem as cores da marca", () => {
    expect(generateTokensCss(tokens)).toContain("--color-*: initial;");
  });
});

describe("validateTokens", () => {
  it("rejeita cor fora do formato #RRGGBB", () => {
    const broken = structuredClone(tokens);
    broken.color.night = { $type: "color", $value: "#0b0e17" };
    expect(() => validateTokens(broken)).toThrow(/color\.night/);
  });

  it("rejeita nome fora de kebab-case", () => {
    const broken = structuredClone(tokens);
    broken.radius.Grande = { $type: "dimension", $value: "40px" };
    expect(() => validateTokens(broken)).toThrow(/kebab-case/);
  });
});

describe("contrastRatio", () => {
  it("preto sobre branco é 21:1", () => {
    expect(contrastRatio("#000000", "#FFFFFF")).toBeCloseTo(21, 5);
  });
});
