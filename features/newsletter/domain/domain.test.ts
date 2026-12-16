import { describe, expect, it } from "vitest";
import { confirmationEmail, escapeHtml, welcomeEmail } from "./emails";
import { adjacentEditions, editionHref, editionLabel, formatSentAt, sortEditions } from "./edition";
import { findLeadMagnet } from "./lead-magnet";
import { inCooldown, looksLikeSpam, outsideAudience } from "./policy";
import { anonymousEmail, normalizeEmail, normalizeSource } from "./subscriber";

describe("e-mail do inscrito", () => {
  it.each([
    ["  Voce@Email.COM ", "voce@email.com"],
    ["a.b+tag@sub.dominio.com.br", "a.b+tag@sub.dominio.com.br"],
  ])("normaliza %s", (raw, expected) => expect(normalizeEmail(raw)).toBe(expected));

  it.each(["", "sem-arroba", "a@b", "a @b.com", "a@@b.com", "a@.com", `${"a".repeat(250)}@b.com`, 42, null])(
    "recusa %s",
    (raw) => expect(normalizeEmail(raw)).toBeNull(),
  );

  it("e-mail anônimo é único e não é entregável", () => {
    expect(anonymousEmail("7")).toBe("anonimo-7@anonimo.invalid");
  });
});

describe("origem da inscrição", () => {
  it.each(["comece", "home", "rodape", "newsletter", "artigo:quanto-tempo-leva", "livro:garra"])(
    "aceita %s",
    (source) => expect(normalizeSource(source)).toBe(source),
  );
  it.each(["", "artigo:", "livro:", "outra", "<script>", 1])("troca %s por desconhecida", (source) =>
    expect(normalizeSource(source)).toBe("desconhecida"),
  );
});

describe("anti-spam", () => {
  it("aceita campo-isca vazio", () => {
    expect(looksLikeSpam("")).toBe(false);
    expect(looksLikeSpam(null)).toBe(false);
  });
  it.each(["x", "http://spam.example", "  y  "])("bloqueia campo-isca preenchido: %s", (value) =>
    expect(looksLikeSpam(value)).toBe(true),
  );

  it("intervalo entre e-mails", () => {
    const t = new Date("2026-12-10T12:00:00Z");
    expect(inCooldown(null, t)).toBe(false);
    expect(inCooldown(new Date(t.getTime() - 60_000), t)).toBe(true);
    expect(inCooldown(new Date(t.getTime() - 180_000), t)).toBe(false);
  });
});

describe("e-mails", () => {
  it("escapa HTML", () => {
    expect(escapeHtml(`<a href="x">'&'</a>`)).toBe("&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;");
  });

  it("confirmação traz o link no HTML e no texto", () => {
    const message = confirmationEmail("voce@email.com", "https://site/newsletter/confirmar?token=abc&x=1");
    expect(message.html).toContain("https://site/newsletter/confirmar?token=abc&amp;x=1");
    expect(message.text).toContain("https://site/newsletter/confirmar?token=abc&x=1");
    expect(message.html).toContain('lang="pt-BR"');
  });

  it("boas-vindas traz o link de saída também no texto puro", () => {
    const message = welcomeEmail("voce@email.com", "https://site/baixar?token=a", "https://site/sair?token=b&c=1");
    expect(message.text).toContain("Sair da lista (https://site/sair?token=b&c=1)");
    expect(message.text).not.toMatch(/<[a-z]/);
  });
});

describe("materiais", () => {
  it("encontra o Protocolo e recusa o resto", () => {
    expect(findLeadMagnet("protocolo-30-dias")?.file).toMatch(/\.pdf$/);
    expect(findLeadMagnet("../../etc/passwd")).toBeNull();
  });
});

describe("arquivo da carta (S6)", () => {
  const list = [
    { number: 1, slug: "um", title: "Um", sentAt: "2026-12-06T15:00:00.000Z", excerpt: "" },
    { number: 3, slug: "tres", title: "Três", sentAt: "2026-12-20T15:00:00.000Z", excerpt: "" },
    { number: 2, slug: "dois", title: "Dois", sentAt: "2026-12-13T15:00:00.000Z", excerpt: "" },
  ];

  it("ordena da mais nova para a mais antiga e navega entre edições", () => {
    expect(sortEditions(list).map((e) => e.number)).toEqual([3, 2, 1]);
    expect(adjacentEditions(list, "dois")).toEqual({ next: list[1], previous: list[0] });
    expect(adjacentEditions(list, "tres").next).toBeUndefined();
    expect(adjacentEditions(list, "um").previous).toBeUndefined();
    expect(adjacentEditions(list, "nenhuma")).toEqual({});
  });

  it("endereço, rótulo e data no dia do Brasil", () => {
    expect(editionHref({ slug: "dois" })).toBe("/newsletter/edicoes/dois");
    expect(editionLabel({ number: 2 })).toBe("Carta nº 2");
    expect(formatSentAt("2026-12-13T02:00:00.000Z")).toBe("12 de dezembro de 2026");
  });

  it("aceita as novas origens de inscrição", () => {
    expect(normalizeSource("ferramenta:66-dias")).toBe("ferramenta:66-dias");
    expect(normalizeSource("carta:dois")).toBe("carta:dois");
    expect(normalizeSource("ferramentas")).toBe("ferramentas");
  });
});

describe("outsideAudience", () => {
  it.each([
    ["en-US,en;q=0.9", "US", true],
    ["en-GB", "IN", true],
    ["pt-BR,pt;q=0.9", "US", false],
    ["en-US,pt;q=0.5", "DE", false],
    ["en-US", "BR", false],
    ["es-ES", "pt", false],
    [null, "US", false],
    ["en-US", null, false],
    ["en-US,ptx;q=0.1", "US", true],
  ])("%s / %s → %s", (language, country, expected) => {
    expect(outsideAudience(language, country)).toBe(expected);
  });
});
