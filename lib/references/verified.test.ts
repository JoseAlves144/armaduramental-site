import { describe, expect, it } from "vitest";
import { findReference, formatReference, VERIFIED_REFERENCES } from "./verified";

describe("referências verificadas", () => {
  it("ids únicos e DOIs no formato https://doi.org/", () => {
    const ids = VERIFIED_REFERENCES.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const reference of VERIFIED_REFERENCES) {
      if ("url" in reference) expect(reference.url).toMatch(/^https:\/\/doi\.org\/10\./);
    }
  });

  it("formata a citação completa", () => {
    expect(formatReference(findReference("E3")!)).toBe(
      "Dai, Milkman & Riis (2014). The fresh start effect: Temporal landmarks motivate aspirational behavior. Management Science, 60(10).",
    );
  });
});
