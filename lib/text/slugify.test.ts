import { describe, expect, it } from "vitest";
import { slugify } from "./slugify";

describe("slugify", () => {
  it("remove acentos, pontuação e maiúsculas", () => {
    expect(slugify("Quanto tempo leva para formar um hábito?")).toBe("quanto-tempo-leva-para-formar-um-habito");
    expect(slugify("Intenções “quando… então…”")).toBe("intencoes-quando-entao");
  });

  it("corta no limite sem deixar palavra pela metade", () => {
    expect(slugify("disciplina permanece sempre", 15)).toBe("disciplina");
  });
});
