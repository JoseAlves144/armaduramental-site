import { describe, expect, it } from "vitest";
import { DEFAULT_SENDER, resolveEmailConfig } from "./config";

describe("configuração de e-mail", () => {
  it("usa o Brevo com chave e remetente", () => {
    const config = resolveEmailConfig({
      VERCEL_ENV: "production",
      BREVO_API_KEY: "xkeysib-123",
      NEWSLETTER_SENDER_EMAIL: "carta@armaduramental.com",
      BREVO_LIST_ID: "7",
      CONTACT_EMAIL: "contato@armaduramental.com",
    });
    expect(config).toEqual({
      transport: "brevo",
      apiKey: "xkeysib-123",
      listId: 7,
      sender: { name: "Armadura Mental", email: "carta@armaduramental.com" },
      replyTo: "contato@armaduramental.com",
    });
  });

  it("fecha as inscrições na produção sem chave", () => {
    expect(resolveEmailConfig({ VERCEL_ENV: "production" }).transport).toBe("disabled");
  });

  it("fecha as inscrições na produção com chave mas sem remetente", () => {
    const config = resolveEmailConfig({ VERCEL_ENV: "production", BREVO_API_KEY: "xkeysib-123" });
    expect(config.transport).toBe("disabled");
    expect(config.apiKey).toBeUndefined();
  });

  it("fecha as inscrições nas prévias sem chave", () => {
    expect(resolveEmailConfig({ VERCEL_ENV: "preview" }).transport).toBe("disabled");
  });

  it("imprime no terminal fora da Vercel (local e CI)", () => {
    const config = resolveEmailConfig({});
    expect(config.transport).toBe("console");
    expect(config.sender).toEqual(DEFAULT_SENDER);
  });

  it("lê a lista do app separada da carta semanal", () => {
    const config = resolveEmailConfig({ BREVO_LIST_ID: "7", BREVO_APP_LIST_ID: "9" });
    expect(config).toMatchObject({ listId: 7, appListId: 9 });
  });

  it("ignora lista inválida", () => {
    expect(resolveEmailConfig({ BREVO_LIST_ID: "abc" }).listId).toBeUndefined();
    expect(resolveEmailConfig({ BREVO_LIST_ID: "0" }).listId).toBeUndefined();
    expect(resolveEmailConfig({ BREVO_APP_LIST_ID: "-2" }).appListId).toBeUndefined();
  });
});
