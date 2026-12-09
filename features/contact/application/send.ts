import { hashIp } from "@/lib/security/tokens";
import { escapeHtml } from "@/lib/text/html";
import {
  CONTACT_LIMITS,
  CONTACT_SUBJECTS,
  type ContactInput,
  type ContactMessage,
  contactRetentionCutoff,
  parseContact,
} from "../domain/contact";
import type { ContactDeps, ContactEmail } from "../domain/ports";

/** Resultado do envio; cada código é uma página /aviso/[codigo]. */
export type ContactNoticeCode = "mensagem-enviada" | "mensagem-incompleta" | "contato-limite" | "contato-falha";

export interface Notice {
  title: string;
  message: string;
  tone: "success" | "danger" | "info";
  next: { href: string; label: string };
}

const BACK = { href: "/contato", label: "Voltar ao formulário" };

export const CONTACT_NOTICES: Record<ContactNoticeCode, Notice> = {
  "mensagem-enviada": {
    title: "Mensagem enviada.",
    message: "Obrigado por escrever. Respondemos pelo e-mail que você informou.",
    tone: "success",
    next: { href: "/blog", label: "Enquanto isso, ler os artigos" },
  },
  "mensagem-incompleta": {
    title: "Confira os campos.",
    message: `Precisamos do seu nome, de um e-mail válido, do assunto e de uma mensagem com pelo menos ${CONTACT_LIMITS.messageMin} caracteres.`,
    tone: "danger",
    next: BACK,
  },
  "contato-limite": {
    title: "Muitas mensagens.",
    message: "Recebemos várias mensagens desta conexão na última hora. Tente de novo mais tarde.",
    tone: "danger",
    next: { href: "/", label: "Voltar ao início" },
  },
  "contato-falha": {
    title: "Não conseguimos enviar.",
    message: "Algo falhou do nosso lado. Tente de novo em alguns minutos.",
    tone: "danger",
    next: BACK,
  },
};

export const CONTACT_NOTICE_CODES = Object.keys(CONTACT_NOTICES) as ContactNoticeCode[];

export function findContactNotice(code: string): Notice | null {
  return Object.hasOwn(CONTACT_NOTICES, code) ? CONTACT_NOTICES[code as ContactNoticeCode] : null;
}

function notification(inbox: string, message: ContactMessage): ContactEmail {
  const subject = CONTACT_SUBJECTS[message.subject];
  const lines = [`Nome: ${message.name}`, `E-mail: ${message.email}`, `Assunto: ${subject}`];
  const html = `<!doctype html><html lang="pt-BR"><body style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#1B2030">
<p style="margin:0 0 12px;color:#5A6275">Mensagem nova pelo formulário de contato do site. Responder a este e-mail responde a quem escreveu.</p>
${lines.map((line) => `<p style="margin:0 0 4px">${escapeHtml(line)}</p>`).join("")}
<hr style="border:none;border-top:1px solid #E3E6EF;margin:16px 0">
<p style="margin:0;white-space:pre-wrap">${escapeHtml(message.message)}</p>
</body></html>`;
  return {
    to: inbox,
    replyTo: message.email,
    subject: `[Contato do site] ${subject}: ${message.name}`.slice(0, 150),
    html,
    text: [...lines, "", message.message].join("\n"),
  };
}

/**
 * Envio do formulário de contato (S-39). A mensagem fica salva no painel (fonte da verdade) e a marca recebe
 * um aviso por e-mail. Nunca se envia nada para o endereço digitado: o formulário não pode ser usado para
 * mandar e-mails a terceiros.
 */
export async function sendContactMessage(deps: ContactDeps, input: ContactInput): Promise<ContactNoticeCode> {
  // Robô: finge que deu certo e não grava nada.
  if (typeof input.honeypot === "string" && input.honeypot.trim() !== "") return "mensagem-enviada";

  const message = parseContact(input);
  if (!message) return "mensagem-incompleta";

  const ipHash = hashIp(input.ip, deps.secret);
  const hourAgo = new Date(deps.now().getTime() - 60 * 60_000);
  try {
    if ((await deps.messages.countSince(ipHash, hourAgo)) >= CONTACT_LIMITS.perIpPerHour) return "contato-limite";
    await deps.messages.save({ ...message, ipHash });
  } catch (error) {
    deps.log("contato: falha ao salvar", error);
    return "contato-falha";
  }

  // Salva no painel = entregue. O aviso por e-mail é um extra: se falhar, a mensagem continua lá.
  try {
    await deps.notifier?.send(notification(deps.inbox, message));
  } catch (error) {
    deps.log("contato: falha ao avisar por e-mail", error);
  }
  return "mensagem-enviada";
}

/** Retenção (Política de Privacidade): apaga mensagens com mais de 12 meses. */
export async function applyContactRetention(deps: ContactDeps): Promise<number> {
  return deps.messages.deleteOlderThan(contactRetentionCutoff(deps.now()));
}
