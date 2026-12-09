import { normalizeEmail } from "@/lib/email/address";

/**
 * Mensagem de contato (S-39, doc 05 §4 ContactMessage). Regras puras: sem banco, sem Next.js.
 */

export const CONTACT_SUBJECTS = {
  duvida: "Dúvida sobre um conteúdo",
  app: "Aplicativo",
  parceria: "Parceria ou divulgação",
  imprensa: "Imprensa",
  outro: "Outro assunto",
} as const;

export type ContactSubject = keyof typeof CONTACT_SUBJECTS;

export const CONTACT_LIMITS = {
  nameMax: 80,
  messageMin: 10,
  messageMax: 4000,
  /** Mensagens por origem (IP com hash) por hora. */
  perIpPerHour: 3,
  /** Mensagens são apagadas depois deste prazo (aparece na Política de Privacidade). */
  retentionDays: 365,
} as const;

export interface ContactMessage {
  name: string;
  email: string;
  subject: ContactSubject;
  message: string;
}

export interface ContactInput {
  name: unknown;
  email: unknown;
  subject: unknown;
  message: unknown;
  honeypot: unknown;
  ip: string;
}

const text = (raw: unknown) => (typeof raw === "string" ? raw.trim() : "");

// Caracteres de controle: removidos do texto (a mensagem mantém só a quebra de linha \n).
const CONTROL = /[\u0000-\u001F\u007F]/g;
const CONTROL_EXCEPT_NEWLINE = /[\u0000-\u0009\u000B-\u001F\u007F]/g;

function isSubject(value: string): value is ContactSubject {
  return Object.hasOwn(CONTACT_SUBJECTS, value);
}

/** Valida e normaliza. `null` = algum campo inválido (a página de aviso explica o que conferir). */
export function parseContact(
  input: Pick<ContactInput, "name" | "email" | "subject" | "message">,
): ContactMessage | null {
  const name = text(input.name).replace(CONTROL, " ").replace(/\s+/g, " ").trim();
  const email = normalizeEmail(input.email);
  const subject = text(input.subject);
  const message = text(input.message).replace(/\r\n?/g, "\n").replace(CONTROL_EXCEPT_NEWLINE, "").trim();
  if (!name || name.length > CONTACT_LIMITS.nameMax || !email || !isSubject(subject)) return null;
  if (message.length < CONTACT_LIMITS.messageMin || message.length > CONTACT_LIMITS.messageMax) return null;
  return { name, email, subject, message };
}

export function contactRetentionCutoff(now: Date): Date {
  return new Date(now.getTime() - CONTACT_LIMITS.retentionDays * 86_400_000);
}
