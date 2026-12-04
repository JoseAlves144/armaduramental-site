import { describe, expect, it } from "vitest";
import {
  articleHref,
  categoriesWithContent,
  formatPublishedAt,
  isCategoryIndexable,
  readingTimeLabel,
  sortByNewest,
  type CategoryWithCount,
} from "./article";

const cat = (slug: string, name: string, articleCount: number): CategoryWithCount => ({
  slug,
  name,
  attribute: "disciplina",
  articleCount,
});

describe("domínio do blog", () => {
  it("monta a URL do artigo dentro da categoria", () => {
    expect(articleHref({ slug: "66-dias", category: { slug: "habitos" } as never })).toBe("/blog/habitos/66-dias");
  });

  it("ordena do mais novo para o mais antigo, com desempate estável pelo slug", () => {
    const sorted = sortByNewest([
      { slug: "b", publishedAt: "2026-12-07" },
      { slug: "c", publishedAt: "2027-01-04" },
      { slug: "a", publishedAt: "2026-12-07" },
    ]);
    expect(sorted.map((a) => a.slug)).toEqual(["c", "a", "b"]);
  });

  it("esconde categorias vazias e ordena por uso, depois por nome em pt-BR", () => {
    const result = categoriesWithContent([
      cat("ia", "IA", 0),
      cat("saude", "Saúde", 1),
      cat("estudos", "Estudos", 1),
      cat("habitos", "Hábitos", 2),
    ]);
    expect(result.map((c) => c.slug)).toEqual(["habitos", "estudos", "saude"]);
  });

  it("só indexa categoria a partir de 2 artigos", () => {
    expect(isCategoryIndexable({ articleCount: 1 })).toBe(false);
    expect(isCategoryIndexable({ articleCount: 2 })).toBe(true);
  });

  it("formata a data em pt-BR sem voltar um dia por causa do fuso", () => {
    expect(formatPublishedAt("2026-12-07")).toMatch(/^07 de dez\.? de 2026$/);
  });

  it("arredonda o tempo de leitura e nunca mostra zero", () => {
    expect(readingTimeLabel(0.2)).toBe("1 min de leitura");
    expect(readingTimeLabel(8.6)).toBe("9 min de leitura");
  });
});
