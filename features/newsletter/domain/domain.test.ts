import { describe, expect, it } from "vitest";
import { confirmationEmail, escapeHtml, welcomeEmail } from "./emails";
import { findLeadMagnet } from "./lead-magnet";
import { inCooldown, looksLikeSpam } from "./policy";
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
