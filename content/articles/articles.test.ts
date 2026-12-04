import { describe, expect, it } from "vitest";
import { countBlocks, plainText, type LexicalBlockNode, type RichTextDocument } from "@/features/blog/domain/rich-text";
import { findReference } from "@/lib/references/verified";
import { seedCategories, seedTags } from "../taxonomy";
import { seedArticles } from "./index";

/** As mesmas regras que o painel valida, conferidas antes de chegar ao banco. */
describe.each(seedArticles.map((a) => [a.slug, a] as const))("artigo inicial %s", (_slug, article) => {
  const body = article.body as unknown as RichTextDocument;
  const text = plainText(body.root);

  it("respeita os limites de tamanho do painel e do Google", () => {
    expect(article.title.length).toBeLessThanOrEqual(110);
    expect(article.excerpt.length).toBeLessThanOrEqual(240);
    expect(article.seo.title.length).toBeLessThanOrEqual(60);
    expect(article.seo.description.length).toBeLessThanOrEqual(160);
  });

  it("começa com resposta curta e tem no máximo 1 chamada para o app", () => {
    expect((body.root.children?.[0] as { fields?: { blockType?: string } }).fields?.blockType).toBe("shortAnswer");
    expect(countBlocks(body, "appCta")).toBeLessThanOrEqual(1);
  });

  it("cita só referências verificadas e lista todas as que usa nos blocos", () => {
    for (const id of article.references) expect(findReference(id), id).toBeDefined();
    const used = (body.root.children ?? [])
      .filter((n): n is LexicalBlockNode => n.type === "block")
      .filter((n) => n.fields.blockType === "reference")
      .map((n) => String(n.fields.reference));
    for (const id of used) expect(article.references).toContain(id);
  });

  it("usa categoria e tags que existem", () => {
    expect(seedCategories.map((c) => c.slug)).toContain(article.category);
    for (const tag of article.tags) expect(seedTags.map((t) => t.slug)).toContain(tag);
  });

  it("tem 3 a 5 perguntas no FAQ", () => {
    expect(article.faq.length).toBeGreaterThanOrEqual(3);
    expect(article.faq.length).toBeLessThanOrEqual(5);
  });

  it("não usa clichês da lista proibida nem exclamação", () => {
    const all = `${article.title} ${article.excerpt} ${text}`.toLowerCase();
    const words = all.replace(/[^\p{L}]+/gu, " ");
    for (const cliche of [
      "zona de conforto",
      "acredite em você",
      "melhor versão",
      "modo monstro",
      "só depende de você",
      "bora",
    ]) {
      // Compara palavras inteiras: "bora" não pode reprovar "laboratórios".
      expect(` ${words} `).not.toContain(` ${cliche} `);
    }
    expect(all).not.toContain("!");
  });
});
