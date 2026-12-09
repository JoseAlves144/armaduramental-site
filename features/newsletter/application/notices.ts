import type { NoticeCode } from "../domain/form-state";
import { EXIT_MESSAGES } from "./exit";
import { MESSAGES } from "./signup";

/**
 * Páginas de aviso (/aviso/[codigo]) para onde os formulários redirecionam depois do envio. São estáticas:
 * os formulários funcionam sem JavaScript próprio e cada visita a /aviso/enviado conta uma conversão na
 * medição de audiência.
 */
export interface Notice {
  title: string;
  message: string;
  tone: "success" | "danger" | "info";
  /** Para onde o botão leva. */
  next: { href: string; label: string };
}

const BACK_TO_FORM = { href: "/comece", label: "Voltar e tentar de novo" };

export const NOTICES: Record<NoticeCode, Notice> = {
  enviado: {
    title: "Confira seu e-mail.",
    message: MESSAGES.sent,
    tone: "success",
    next: { href: "/blog", label: "Enquanto isso, ler os artigos" },
  },
  "lista-app": {
    title: "Você está na lista do app.",
    message: MESSAGES.appConfirmed,
    tone: "success",
    next: { href: "/blog", label: "Enquanto isso, ler os artigos" },
  },
  "pedido-recebido": {
    title: "Pedido recebido.",
    message: EXIT_MESSAGES.deletionRequested,
    tone: "success",
    next: { href: "/", label: "Voltar ao início" },
  },
  fechado: {
    title: "Inscrições em breve.",
    message: MESSAGES.closed,
    tone: "info",
    next: { href: "/blog", label: "Ler os artigos" },
  },
  email: { title: "Confira o e-mail digitado.", message: MESSAGES.invalidEmail, tone: "danger", next: BACK_TO_FORM },
  consentimento: {
    title: "Falta o consentimento.",
    message: MESSAGES.consentRequired,
    tone: "danger",
    next: BACK_TO_FORM,
  },
  limite: {
    title: "Muitas tentativas.",
    message: MESSAGES.tooMany,
    tone: "danger",
    next: { href: "/blog", label: "Ler os artigos" },
  },
  falha: { title: "Não conseguimos enviar.", message: MESSAGES.sendFailed, tone: "danger", next: BACK_TO_FORM },
  "link-invalido": { title: "Link inválido.", message: MESSAGES.linkInvalid, tone: "danger", next: BACK_TO_FORM },
  "link-vencido": { title: "Link vencido.", message: MESSAGES.linkExpired, tone: "danger", next: BACK_TO_FORM },
  saiu: {
    title: "Você saiu das listas.",
    message: EXIT_MESSAGES.unsubscribed,
    tone: "success",
    next: { href: "/blog", label: "Continuar lendo o blog" },
  },
  "saida-invalida": {
    title: "Link inválido.",
    message: EXIT_MESSAGES.linkInvalid,
    tone: "danger",
    next: { href: "/", label: "Voltar ao início" },
  },
  "dados-excluidos": {
    title: "Dados excluídos.",
    message: EXIT_MESSAGES.deleted,
    tone: "success",
    next: { href: "/", label: "Voltar ao início" },
  },
  "exclusao-invalida": {
    title: "Link vencido ou inválido.",
    message: EXIT_MESSAGES.deletionLinkInvalid,
    tone: "danger",
    next: { href: "/lgpd", label: "Fazer um novo pedido" },
  },
};

export const NOTICE_CODES = Object.keys(NOTICES) as NoticeCode[];

export function findNotice(code: string): Notice | null {
  return Object.hasOwn(NOTICES, code) ? NOTICES[code as NoticeCode] : null;
}
