/**
 * Inscrito da newsletter (doc 05 §4). Regras puras: sem banco, sem Next.js.
 */

export type SubscriberStatus = "pendente" | "confirmado" | "descadastrado" | "anonimizado";

export interface Subscriber {
  id: string;
  email: string;
  status: SubscriberStatus;
  source: string;
  confirmTokenHash?: string | null;
  confirmTokenExpiresAt?: Date | null;
  confirmedAt?: Date | null;
  unsubscribedAt?: Date | null;
  /** Último e-mail enviado a este endereço (evita usar o formulário para bombardear alguém). */
  lastEmailAt?: Date | null;
  createdAt: Date;
}

export const MAX_EMAIL_LENGTH = 254;

/** Validação pragmática (o e-mail de confirmação é a prova real). Recusa espaços, falta de @ e de domínio. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

export function normalizeEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const email = raw.trim().toLowerCase();
  if (email.length === 0 || email.length > MAX_EMAIL_LENGTH) return null;
  return EMAIL_PATTERN.test(email) ? email : null;
}

/** Origem da inscrição, para medir o funil (doc 05: comece, artigo:slug, livro:slug, rodapé). */
const SOURCE_PATTERN = /^(home|comece|newsletter|rodape|(artigo|livro):[a-z0-9-]{1,120})$/;

export function normalizeSource(raw: unknown): string {
  return typeof raw === "string" && SOURCE_PATTERN.test(raw) ? raw : "desconhecida";
}

/** E-mail anônimo e único que substitui o real na exclusão/retenção (mantém o registro de consentimento). */
export function anonymousEmail(id: string): string {
  return `anonimo-${id}@anonimo.invalid`;
}
