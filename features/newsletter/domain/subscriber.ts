/**
 * Inscrito da newsletter (doc 05 §4). Regras puras: sem banco, sem Next.js.
 */

export type SubscriberStatus = "pendente" | "confirmado" | "descadastrado" | "anonimizado";

/**
 * Listas de e-mail (S5). Cada uma tem consentimento, e-mails e lista no provedor próprios:
 * - newsletter: Protocolo de 30 dias + carta semanal;
 * - app: aviso de lançamento do aplicativo e, se pedido, convite para o beta.
 * A confirmação do e-mail (double opt-in) é por lista: entrar numa lista nova pede um clique novo.
 */
export type ListId = "newsletter" | "app";

export function normalizeList(raw: unknown): ListId {
  return raw === "app" ? "app" : "newsletter";
}

/** União sem repetição, na ordem fixa das listas. */
export function mergeLists(...groups: readonly (readonly ListId[])[]): ListId[] {
  const all = new Set(groups.flat());
  return (["newsletter", "app"] as const).filter((list) => all.has(list));
}

export interface Subscriber {
  id: string;
  email: string;
  status: SubscriberStatus;
  source: string;
  /** Listas confirmadas. */
  lists: ListId[];
  /** Listas pedidas que esperam o clique de confirmação. */
  pendingLists: ListId[];
  /** Pediu convite para o beta do app (lista "app"). */
  betaTester: boolean;
  confirmTokenHash?: string | null;
  confirmTokenExpiresAt?: Date | null;
  confirmedAt?: Date | null;
  unsubscribedAt?: Date | null;
  /** Último e-mail enviado a este endereço (evita usar o formulário para bombardear alguém). */
  lastEmailAt?: Date | null;
  createdAt: Date;
}

export { MAX_EMAIL_LENGTH, normalizeEmail } from "@/lib/email/address";

/** Origem da inscrição, para medir o funil (doc 05: comece, artigo:slug, livro:slug, rodapé). */
const SOURCE_PATTERN =
  /^(home|comece|newsletter|rodape|aplicativo|ferramentas|(artigo|livro|carta|ferramenta):[a-z0-9-]{1,120})$/;

export function normalizeSource(raw: unknown): string {
  return typeof raw === "string" && SOURCE_PATTERN.test(raw) ? raw : "desconhecida";
}

/** E-mail anônimo e único que substitui o real na exclusão/retenção (mantém o registro de consentimento). */
export function anonymousEmail(id: string): string {
  return `anonimo-${id}@anonimo.invalid`;
}
