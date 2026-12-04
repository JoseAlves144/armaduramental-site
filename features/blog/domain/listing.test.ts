import { describe, expect, it } from "vitest";
import type { ArticleSummary } from "./article";
import { pageHref, paginate, relatedArticles } from "./listing";

const summary = (slug: string, category: string, tags: string[], publishedAt: string): ArticleSummary => ({
  slug,
  title: slug,
  excerpt: "",
  category: { slug: category, name: category, attribute: "disciplina" },
  publishedAt,
  readingMinutes: 5,
  cover: { motif: "curve" },
  tags: tags.map((t) => ({ slug: t, name: t })),
});

describe("paginação", () => {
  it("divide em páginas e recusa página inexistente", () => {
    const items = Array.from({ length: 20 }, (_, i) => i);
    expect(paginate(items, 3, 9)).toEqual({ items: [18, 19], page: 3, totalPages: 3, totalItems: 20 });
    expect(paginate(items, 4, 9)).toBeNull();
    expect(paginate(items, 0, 9)).toBeNull();
    expect(paginate([], 1, 9)?.items).toEqual([]);
  });

  it("gera URLs limpas", () => {
    expect(pageHref("/blog", 1)).toBe("/blog");
    expect(pageHref("/blog/habitos", 2)).toBe("/blog/habitos/pagina/2");
  });
});

describe("relacionados", () => {
  const all = [
    summary("atual", "habitos", ["a"], "2026-12-07"),
    summary("mesma-cat", "habitos", [], "2026-12-01"),
    summary("tag-comum", "psicologia", ["a"], "2026-12-20"),
    summary("nada", "saude", [], "2026-12-30"),
    summary("manual", "saude", [], "2026-11-01"),
  ];
  const current = { slug: "atual", category: all[0]!.category, tags: [{ slug: "a", name: "a" }] };

  it("prioriza os manuais e completa por categoria, tags e data", () => {
    const related = relatedArticles({ ...current, manualRelatedSlugs: ["manual"] }, all);
    expect(related.map((a) => a.slug)).toEqual(["manual", "mesma-cat", "tag-comum"]);
  });

  it("nunca inclui o próprio artigo", () => {
    expect(relatedArticles({ ...current, manualRelatedSlugs: ["atual"] }, all).map((a) => a.slug)).not.toContain(
      "atual",
    );
  });
});
