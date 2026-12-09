/**
 * Resultado de um caso de uso de formulário. A mensagem é sempre segura para mostrar.
 * `notice` identifica a página de aviso para onde os formulários sem JavaScript redirecionam (ver notices.ts).
 */
export interface FormState {
  status: "success" | "error";
  message: string;
  notice?: NoticeCode;
  /** Link extra mostrado junto da mensagem (ex.: baixar o material logo após confirmar). */
  link?: { href: string; label: string };
}

export type NoticeCode =
  | "enviado"
  | "lista-app"
  | "fechado"
  | "email"
  | "consentimento"
  | "limite"
  | "falha"
  | "pedido-recebido"
  | "link-invalido"
  | "link-vencido"
  | "saiu"
  | "saida-invalida"
  | "dados-excluidos"
  | "exclusao-invalida";

export const success = (message: string, extra: Pick<FormState, "link" | "notice"> = {}): FormState => ({
  status: "success",
  message,
  ...extra,
});

export const failure = (message: string, notice?: NoticeCode): FormState => ({
  status: "error",
  message,
  ...(notice ? { notice } : {}),
});
