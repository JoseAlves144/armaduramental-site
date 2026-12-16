import { describe, expect, it } from "vitest";
import { letterEditionBody, letterEmailHtml, letterEmailText } from "@/features/newsletter/domain/letter";
import { seedArticles } from "./articles";
import { letters } from "./letters";

const SITE = "https://www.armaduramental.com";
const articlePaths = new Set(seedArticles.map((article) => `/blog/${article.category}/${article.slug}`));

describe("cartas de domingo", () => {
  it("são numeradas em sequência, com slugs únicos, aos domingos às 8h de Brasília", () => {
    expect(letters.map((letter) => letter.number)).toEqual(letters.map((_, index) => index + 1));
    expect(new Set(letters.map((letter) => letter.slug)).size).toBe(letters.length);
    for (const letter of letters) {
      const date = new Date(letter.sentAt);
      expect(date.getUTCDay(), letter.slug).toBe(0);
      expect(date.getUTCHours(), letter.slug).toBe(11);
    }
  });

  describe.each(letters.map((letter) => [letter.number, letter] as const))("carta nº %s", (_n, letter) => {
    const text = letterEmailText(letter, SITE);

    it("respeita os limites do painel e da caixa de entrada", () => {
      expect(letter.title.length).toBeLessThanOrEqual(110);
      expect(letter.excerpt.length).toBeLessThanOrEqual(240);
      expect(letter.preheader.length).toBeLessThanOrEqual(110);
      expect(letter.action.length).toBeGreaterThanOrEqual(2);
    });

    it("indica um artigo que existe e só usa links internos válidos", () => {
      expect(articlePaths.has(letter.article.href), letter.article.href).toBe(true);
    });

    it("segue a voz da marca: sem exclamação e sem clichês", () => {
      expect(text).not.toContain("!");
      expect(text, "sublinhado solto vira itálico por engano").not.toContain("_");
      for (const cliche of ["zona de conforto", "acredite em você", "melhor versão", "modo monstro", "bora"]) {
        expect(text.toLowerCase(), cliche).not.toMatch(new RegExp(`\\b${cliche}\\b`));
      }
    });

    it("o e-mail tem assinatura, link do artigo e descadastro da Brevo", () => {
      const html = letterEmailHtml(letter, SITE);
      expect(html).toContain("{{ unsubscribe }}");
      expect(html).toContain(`${SITE}${letter.article.href}`);
      expect(html).toContain("José Alves, Armadura Mental");
      expect(html).not.toMatch(/\*\*|\]\(/); // marcação toda convertida
    });

    it("a edição do site tem o mesmo texto, com a ação do dia", () => {
      const json = JSON.stringify(letterEditionBody(letter));
      expect(json).toContain("A ação de hoje");
      for (const step of letter.action) expect(json).toContain(step.replace(/\*\*/g, ""));
    });
  });
});
