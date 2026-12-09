import { beforeEach, describe, expect, it } from "vitest";
import { parseContact } from "../domain/contact";
import type { ContactDeps, ContactEmail, StoredContact } from "../domain/ports";
import { applyContactRetention, findContactNotice, sendContactMessage } from "./send";

const DAY = 86_400_000;
let now: Date;
let saved: (StoredContact & { at: Date })[];
let sent: ContactEmail[];
let deps: ContactDeps;

beforeEach(() => {
  now = new Date("2026-12-10T12:00:00Z");
  saved = [];
  sent = [];
  deps = {
    messages: {
      save: async (message) => void saved.push({ ...message, at: now }),
      countSince: async (ipHash, since) => saved.filter((m) => m.ipHash === ipHash && m.at >= since).length,
      deleteOlderThan: async (before) => {
        const old = saved.filter((m) => m.at < before).length;
        saved = saved.filter((m) => m.at >= before);
        return old;
      },
    },
    notifier: { send: async (email) => void sent.push(email) },
    inbox: "armaduramental@gmail.com",
    secret: "segredo-de-teste-com-mais-de-32-caracteres",
    now: () => now,
    log: () => {},
  };
});

const form = (overrides: Record<string, unknown> = {}) => ({
  name: "  Ana   Souza ",
  email: "Ana@Email.com",
  subject: "app",
  message: "Quando o app sai para iPhone?",
  honeypot: "",
  ip: "10.0.0.1",
  ...overrides,
});

describe("validação", () => {
  it("normaliza nome, e-mail e quebras de linha", () => {
    expect(parseContact(form({ message: "Linha 1\r\nLinha 2\u0007" }))).toEqual({
      name: "Ana Souza",
      email: "ana@email.com",
      subject: "app",
      message: "Linha 1\nLinha 2",
    });
  });

  it.each([
    ["sem nome", { name: "  " }],
    ["e-mail inválido", { email: "ana" }],
    ["assunto fora da lista", { subject: "toString" }],
    ["mensagem curta", { message: "oi" }],
    ["mensagem longa", { message: "x".repeat(4001) }],
    ["campo que não é texto", { message: 42 }],
  ])("recusa %s", (_, overrides) => expect(parseContact(form(overrides))).toBeNull());
});

describe("envio", () => {
  it("salva, avisa a marca com resposta para quem escreveu e não guarda o IP", async () => {
    expect(await sendContactMessage(deps, form())).toBe("mensagem-enviada");
    expect(saved).toHaveLength(1);
    expect(saved[0]?.ipHash).not.toContain("10.0.0.1");
    expect(sent[0]).toMatchObject({ to: "armaduramental@gmail.com", replyTo: "ana@email.com" });
    expect(sent[0]?.subject).toContain("Aplicativo");
  });

  it("escapa HTML do texto enviado", async () => {
    await sendContactMessage(deps, form({ name: "<b>Ana</b>", message: "<script>alert(1)</script> oi" }));
    expect(sent[0]?.html).not.toContain("<script>");
    expect(sent[0]?.html).toContain("&lt;script&gt;");
  });

  it("robô: finge sucesso e não grava", async () => {
    expect(await sendContactMessage(deps, form({ honeypot: "spam" }))).toBe("mensagem-enviada");
    expect(saved).toHaveLength(0);
    expect(sent).toHaveLength(0);
  });

  it("dados inválidos não gravam nada", async () => {
    expect(await sendContactMessage(deps, form({ email: "x" }))).toBe("mensagem-incompleta");
    expect(saved).toHaveLength(0);
  });

  it("limita 3 mensagens por hora por origem", async () => {
    for (let i = 0; i < 3; i++) await sendContactMessage(deps, form());
    expect(await sendContactMessage(deps, form())).toBe("contato-limite");
    expect(await sendContactMessage(deps, form({ ip: "10.0.0.2" }))).toBe("mensagem-enviada");
  });

  it("aviso por e-mail falhou ou está desligado: a mensagem continua salva", async () => {
    deps.notifier = {
      send: async () => {
        throw new Error("fora do ar");
      },
    };
    expect(await sendContactMessage(deps, form())).toBe("mensagem-enviada");
    expect(await sendContactMessage({ ...deps, notifier: undefined }, form())).toBe("mensagem-enviada");
    expect(saved).toHaveLength(2);
  });

  it("banco fora do ar vira aviso de falha", async () => {
    deps.messages.save = async () => {
      throw new Error("banco");
    };
    expect(await sendContactMessage(deps, form())).toBe("contato-falha");
  });
});

describe("retenção e avisos", () => {
  it("apaga mensagens com mais de 12 meses", async () => {
    await sendContactMessage(deps, form());
    now = new Date(now.getTime() + 200 * DAY);
    await sendContactMessage(deps, form());
    now = new Date(now.getTime() + 200 * DAY);
    expect(await applyContactRetention(deps)).toBe(1);
    expect(saved).toHaveLength(1);
  });

  it("cada resultado tem página de aviso", () => {
    expect(findContactNotice("mensagem-enviada")?.tone).toBe("success");
    expect(findContactNotice("toString")).toBeNull();
  });
});
