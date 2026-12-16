import { beforeEach, describe, expect, it } from "vitest";
import { signToken } from "@/lib/security/tokens";
import type { EmailMessage, NewConsent, NewsletterDeps, SubscriberRepository } from "../domain/ports";
import type { ListId, Subscriber } from "../domain/subscriber";
import { applyRetention, authorizeDownload, executeDeletion, requestDeletion, unsubscribe } from "./exit";
import { confirm, MESSAGES, subscribe } from "./signup";

const SECRET = "segredo-de-teste-com-mais-de-32-caracteres";
const DAY = 86_400_000;

class MemoryRepo implements SubscriberRepository {
  rows: Subscriber[] = [];
  consents: (NewConsent & { at: Date })[] = [];
  constructor(private clock: () => Date) {}
  async findByEmail(email: string) {
    return this.rows.find((r) => r.email === email) ?? null;
  }
  async findById(id: string) {
    return this.rows.find((r) => r.id === id) ?? null;
  }
  async findByConfirmTokenHash(hash: string) {
    return this.rows.find((r) => r.confirmTokenHash === hash) ?? null;
  }
  async create(data: Parameters<SubscriberRepository["create"]>[0]) {
    const row: Subscriber = {
      id: String(this.rows.length + 1),
      createdAt: this.clock(),
      lists: [],
      pendingLists: [],
      betaTester: false,
      ...data,
    };
    this.rows.push(row);
    return row;
  }
  async update(id: string, patch: Parameters<SubscriberRepository["update"]>[1]) {
    const row = this.rows.find((r) => r.id === id);
    if (!row) throw new Error("não existe");
    Object.assign(row, patch);
    return row;
  }
  async addConsent(consent: NewConsent) {
    this.consents.push({ ...consent, at: this.clock() });
  }
  async countConsentsSince(ipHash: string | null, since: Date) {
    return this.consents.filter((c) => (ipHash === null || c.ipHash === ipHash) && c.at >= since).length;
  }
  async listExpired(before: Date) {
    return this.rows.filter(
      (r) =>
        (r.status === "descadastrado" && r.unsubscribedAt && r.unsubscribedAt < before) ||
        (r.status === "pendente" && r.createdAt < before),
    );
  }
}

let now: Date;
let repo: MemoryRepo;
let sent: EmailMessage[];
let contacts: string[];
let contactLists: ListId[][];
let deps: NewsletterDeps;

const linkFrom = (message: EmailMessage | undefined, prefix: string) => {
  const match = message?.text.match(new RegExp(`${prefix}([^\\s)]+)`));
  if (!match?.[1]) throw new Error(`link ${prefix} não encontrado`);
  return decodeURIComponent(match[1]);
};

function form(overrides: Partial<Parameters<typeof subscribe>[1]> = {}) {
  return {
    email: "Voce@Email.com ",
    consent: "on",
    honeypot: "",
    source: "comece",
    ip: "10.0.0.1",
    userAgent: "Teste",
    ...overrides,
  };
}

beforeEach(() => {
  now = new Date("2026-12-10T12:00:00Z");
  const clock = () => now;
  repo = new MemoryRepo(clock);
  sent = [];
  contacts = [];
  contactLists = [];
  deps = {
    enabled: true,
    subscribers: repo,
    mailer: { send: async (m) => void sent.push(m) },
    contacts: {
      addConfirmed: async (email, { lists }) => {
        contacts.push(`+${email}`);
        contactLists.push(lists);
      },
      unsubscribe: async (email) => void contacts.push(`-${email}`),
      remove: async (email) => void contacts.push(`x${email}`),
    },
    links: {
      confirm: (t) => `https://site/newsletter/confirmar?token=${encodeURIComponent(t)}`,
      unsubscribe: (t) => `https://site/newsletter/sair?token=${encodeURIComponent(t)}`,
      download: (t) => `https://site/materiais/protocolo-30-dias/baixar?token=${encodeURIComponent(t)}`,
      deleteData: (t) => `https://site/lgpd/excluir?token=${encodeURIComponent(t)}`,
    },
    secret: SECRET,
    now: clock,
    log: () => {},
  };
});

const advance = (ms: number) => (now = new Date(now.getTime() + ms));

describe("inscrição", () => {
  it("cria pendente, grava o consentimento e envia a confirmação", async () => {
    const result = await subscribe(deps, form());
    expect(result).toMatchObject({ status: "success", message: MESSAGES.sent, notice: "enviado" });
    expect(repo.rows).toHaveLength(1);
    expect(repo.rows[0]).toMatchObject({ email: "voce@email.com", status: "pendente", source: "comece" });
    expect(repo.rows[0]?.confirmTokenHash).toMatch(/^[a-f0-9]{64}$/);
    expect(repo.consents[0]?.consent.version).toBe("2026-12-05");
    expect(repo.consents[0]?.ipHash).not.toContain("10.0.0.1");
    expect(sent[0]?.subject).toMatch(/Confirme/);
    expect(contacts).toEqual([]); // só entra no provedor depois de confirmar
  });

  it("fecha quando o envio de e-mail não está configurado", async () => {
    expect((await subscribe({ ...deps, enabled: false }, form())).status).toBe("error");
    expect(repo.rows).toHaveLength(0);
  });

  it.each([
    ["e-mail inválido", { email: "nao-e-email" }, MESSAGES.invalidEmail],
    ["sem consentimento", { consent: null }, MESSAGES.consentRequired],
  ])("recusa %s", async (_, overrides, message) => {
    expect(await subscribe(deps, form(overrides))).toMatchObject({ status: "error", message });
    expect(sent).toHaveLength(0);
  });

  it.each([["campo invisível preenchido", { honeypot: "http://spam" }]])(
    "finge sucesso para robô: %s",
    async (_, overrides) => {
      expect((await subscribe(deps, form(overrides))).status).toBe("success");
      expect(repo.rows).toHaveLength(0);
      expect(sent).toHaveLength(0);
    },
  );

  it("limita tentativas por origem", async () => {
    for (let i = 0; i < 5; i++) await subscribe(deps, form({ email: `p${i}@email.com` }));
    expect(await subscribe(deps, form({ email: "p9@email.com" }))).toMatchObject({
      status: "error",
      message: MESSAGES.tooMany,
    });
    advance(61 * 60_000);
    expect((await subscribe(deps, form({ email: "p9@email.com" }))).status).toBe("success");
  });

  it("quem não confirmou recebe no máximo um link por dia", async () => {
    await subscribe(deps, form());
    await subscribe(deps, form({ ip: "10.0.0.2" }));
    expect(sent).toHaveLength(1);
    advance(3 * 60 * 60_000);
    expect((await subscribe(deps, form({ ip: "10.0.0.2" }))).status).toBe("success");
    expect(sent).toHaveLength(1);
    advance(24 * 60 * 60_000);
    await subscribe(deps, form({ ip: "10.0.0.2" }));
    expect(sent).toHaveLength(2);
  });

  it("finge sucesso e não envia nada para pedido sem sinal do público (idioma e país de fora)", async () => {
    const foreign = { acceptLanguage: "en-US,en;q=0.9", country: "US" };
    expect((await subscribe(deps, form(foreign))).status).toBe("success");
    expect(repo.rows).toHaveLength(0);
    expect(sent).toHaveLength(0);
    // Brasileiro no exterior (navegador em português) e navegador em inglês no Brasil passam.
    await subscribe(deps, form({ email: "a@email.com", acceptLanguage: "pt-BR,pt;q=0.9,en;q=0.8", country: "US" }));
    await subscribe(deps, form({ email: "b@email.com", acceptLanguage: "en-US", country: "BR", ip: "10.0.0.3" }));
    expect(sent).toHaveLength(2);
  });

  it("teto do site inteiro: ataque com muitos IPs não dispara mais de 20 e-mails por hora", async () => {
    for (let i = 0; i < 20; i++) await subscribe(deps, form({ email: `v${i}@email.com`, ip: `10.1.0.${i}` }));
    expect(sent).toHaveLength(20);
    expect(await subscribe(deps, form({ email: "v99@email.com", ip: "10.2.0.1" }))).toMatchObject({
      status: "error",
      message: MESSAGES.busy,
    });
    expect(sent).toHaveLength(20);
  });

  it("já confirmado: reenvia o material com a mesma resposta (não revela quem está na lista)", async () => {
    await subscribe(deps, form());
    await confirm(deps, linkFrom(sent[0], "token="));
    advance(5 * 60_000);
    const result = await subscribe(deps, form());
    expect(result).toMatchObject({ status: "success", message: MESSAGES.sent, notice: "enviado" });
    expect(sent.at(-1)?.subject).toMatch(/Protocolo/);
    expect(repo.rows[0]?.status).toBe("confirmado");
  });

  it("falha do provedor vira mensagem amigável", async () => {
    deps.mailer = {
      send: async () => {
        throw new Error("Brevo fora do ar");
      },
    };
    expect(await subscribe(deps, form())).toMatchObject({
      status: "error",
      message: MESSAGES.sendFailed,
      notice: "falha",
    });
  });
});

describe("confirmação", () => {
  it("confirma, envia ao provedor, manda o material e devolve o link de download", async () => {
    await subscribe(deps, form());
    const result = await confirm(deps, linkFrom(sent[0], "token="));
    expect(result.status).toBe("success");
    expect(result.link?.href).toContain("/materiais/protocolo-30-dias/baixar?token=");
    expect(repo.rows[0]).toMatchObject({ status: "confirmado", confirmTokenHash: null });
    expect(contacts).toEqual(["+voce@email.com"]);
    expect(sent[1]?.text).toContain("/newsletter/sair?token=");
  });

  it("o link só vale uma vez", async () => {
    await subscribe(deps, form());
    const token = linkFrom(sent[0], "token=");
    await confirm(deps, token);
    expect(await confirm(deps, token)).toMatchObject({ status: "error", message: MESSAGES.linkInvalid });
  });

  it("o link vence em 48 horas", async () => {
    await subscribe(deps, form());
    advance(49 * 3_600_000);
    expect(await confirm(deps, linkFrom(sent[0], "token="))).toMatchObject({
      status: "error",
      message: MESSAGES.linkExpired,
    });
  });

  it("confirma mesmo se o provedor falhar", async () => {
    await subscribe(deps, form());
    deps.contacts.addConfirmed = async () => {
      throw new Error("fora do ar");
    };
    expect((await confirm(deps, linkFrom(sent[0], "token="))).status).toBe("success");
    expect(repo.rows[0]?.status).toBe("confirmado");
  });

  it.each([undefined, "", "curto", "x".repeat(500)])("recusa token inválido %#", async (token) => {
    expect((await confirm(deps, token)).status).toBe("error");
  });
});

async function confirmedSubscriber() {
  await subscribe(deps, form());
  return confirm(deps, linkFrom(sent.at(-1), "token="));
}

describe("download do material", () => {
  it("libera para inscrito confirmado", async () => {
    const result = await confirmedSubscriber();
    const token = new URL(result.link?.href ?? "").searchParams.get("token");
    expect((await authorizeDownload(deps, "protocolo-30-dias", token))?.slug).toBe("protocolo-30-dias");
  });

  it("recusa outro material, token adulterado e inscrito que saiu", async () => {
    const result = await confirmedSubscriber();
    const token = new URL(result.link?.href ?? "").searchParams.get("token");
    expect(await authorizeDownload(deps, "outro-material", token)).toBeNull();
    expect(await authorizeDownload(deps, "protocolo-30-dias", `${token}x`)).toBeNull();
    await unsubscribe(deps, linkFrom(sent[1], "sair\\?token="));
    expect(await authorizeDownload(deps, "protocolo-30-dias", token)).toBeNull();
  });
});

describe("sair da lista", () => {
  it("descadastra e avisa o provedor", async () => {
    await confirmedSubscriber();
    expect((await unsubscribe(deps, linkFrom(sent[1], "sair\\?token="))).status).toBe("success");
    expect(repo.rows[0]).toMatchObject({ status: "descadastrado" });
    expect(contacts).toContain("-voce@email.com");
  });

  it("recusa link inválido", async () => {
    expect((await unsubscribe(deps, "abc.def")).status).toBe("error");
  });
});

describe("LGPD", () => {
  it("pedido de exclusão não revela se o e-mail existe", async () => {
    const unknown = await requestDeletion(deps, "ninguem@email.com");
    await confirmedSubscriber();
    advance(5 * 60_000);
    const known = await requestDeletion(deps, "voce@email.com");
    expect(unknown).toEqual(known);
    expect(sent.at(-1)?.subject).toMatch(/exclusão/);
  });

  it("exclusão confirmada anonimiza, mantém o consentimento e apaga do provedor", async () => {
    await confirmedSubscriber();
    advance(5 * 60_000);
    await requestDeletion(deps, "voce@email.com");
    const result = await executeDeletion(deps, linkFrom(sent.at(-1), "token="));
    expect(result.status).toBe("success");
    expect(repo.rows[0]?.email).toBe("anonimo-1@anonimo.invalid");
    expect(repo.rows[0]?.status).toBe("anonimizado");
    expect(repo.consents).toHaveLength(1);
    expect(contacts).toContain("xvoce@email.com");
  });

  it("link de exclusão vence em 24 horas e não aceita token de outra finalidade", async () => {
    const expired = signToken({ email: "voce@email.com" }, SECRET, "excluir-dados", new Date(now.getTime() - 1));
    expect((await executeDeletion(deps, expired)).status).toBe("error");
    const wrong = signToken({ email: "voce@email.com" }, SECRET, "sair", new Date(now.getTime() + DAY));
    expect((await executeDeletion(deps, wrong)).status).toBe("error");
  });

  it("retenção anonimiza descadastrados e pendentes antigos, e mais ninguém", async () => {
    await subscribe(deps, form({ email: "pendente@email.com" }));
    await confirmedSubscriber();
    advance(5 * 60_000);
    await subscribe(deps, form({ email: "sai@email.com", ip: "10.0.0.9" }));
    await confirm(deps, linkFrom(sent.at(-1), "token="));
    await unsubscribe(deps, linkFrom(sent.at(-1), "sair\\?token="));
    advance(31 * DAY);
    expect(await applyRetention(deps)).toBe(2);
    expect(repo.rows.map((r) => r.status)).toEqual(["anonimizado", "confirmado", "anonimizado"]);
  });
});

const appForm = (overrides: Partial<Parameters<typeof subscribe>[1]> = {}) =>
  form({ list: "app", source: "aplicativo", ...overrides });

describe("lista do app (S5)", () => {
  it("inscreve só na lista do app, com consentimento próprio, e confirma sem o Protocolo", async () => {
    await subscribe(deps, appForm({ beta: "on" }));
    expect(repo.rows[0]).toMatchObject({ status: "pendente", lists: [], pendingLists: ["app"], betaTester: true });
    expect(repo.consents[0]?.consent.purpose).toBe("app");
    expect(sent[0]?.subject).toMatch(/lista do app/);

    const result = await confirm(deps, linkFrom(sent[0], "token="));
    expect(result).toMatchObject({ status: "success", message: MESSAGES.appConfirmed, notice: "lista-app" });
    expect(result.link).toBeUndefined();
    expect(repo.rows[0]).toMatchObject({ status: "confirmado", lists: ["app"], pendingLists: [] });
    expect(contactLists).toEqual([["app"]]);
    expect(sent[1]?.subject).toMatch(/lista do app/);
    expect(sent[1]?.text).toMatch(/convite/);
  });

  it("quem já assina a carta precisa confirmar a lista nova e continua na carta", async () => {
    await confirmedSubscriber();
    advance(5 * 60_000);
    await subscribe(deps, appForm({ ip: "10.0.0.2" }));
    expect(sent.at(-1)?.subject).toMatch(/Confirme/);
    expect(repo.rows[0]).toMatchObject({ status: "confirmado", lists: ["newsletter"], pendingLists: ["app"] });

    await confirm(deps, linkFrom(sent.at(-1), "token="));
    expect(repo.rows[0]).toMatchObject({ lists: ["newsletter", "app"], pendingLists: [] });
    expect(contactLists.at(-1)).toEqual(["app"]);
  });

  it("assinante do app não baixa o Protocolo", async () => {
    await subscribe(deps, appForm());
    await confirm(deps, linkFrom(sent[0], "token="));
    const token = signToken({ sid: "1", m: "protocolo-30-dias" }, SECRET, "baixar", new Date(now.getTime() + DAY));
    expect(await authorizeDownload(deps, "protocolo-30-dias", token)).toBeNull();
  });

  it("sair tira de todas as listas", async () => {
    await subscribe(deps, appForm({ beta: "on" }));
    await confirm(deps, linkFrom(sent[0], "token="));
    await unsubscribe(deps, linkFrom(sent.at(-1), "sair\\?token="));
    expect(repo.rows[0]).toMatchObject({ status: "descadastrado", lists: [], pendingLists: [], betaTester: false });
  });

  it("pendente antigo, de antes das listas, confirma a carta semanal", async () => {
    await subscribe(deps, form());
    const row = repo.rows[0];
    if (row) row.pendingLists = [];
    expect((await confirm(deps, linkFrom(sent[0], "token="))).link).toBeDefined();
    expect(repo.rows[0]?.lists).toEqual(["newsletter"]);
  });
});
