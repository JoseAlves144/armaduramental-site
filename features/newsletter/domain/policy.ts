/**
 * Prazos e limites da newsletter, num só lugar (aparecem também na Política de Privacidade).
 */

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export const POLICY = {
  /** Validade do link de confirmação. */
  confirmLinkTtlMs: 48 * HOUR,
  /** Validade do link de download do material. */
  downloadLinkTtlMs: 30 * DAY,
  /** Validade do link de exclusão de dados pedido no /lgpd. */
  deletionLinkTtlMs: 24 * HOUR,
  /** Link de saída da lista: vale "para sempre" (10 anos). */
  unsubscribeLinkTtlMs: 3650 * DAY,
  /** Intervalo mínimo entre dois e-mails para o mesmo endereço. */
  emailCooldownMs: 2 * MINUTE,
  /** Máximo de inscrições por origem (IP com hash) por hora. */
  maxSignupsPerIpPerHour: 5,
  /** Descadastrados e pendentes que nunca confirmaram são anonimizados depois deste prazo. */
  retentionDays: 30,
} as const;

/**
 * `true` quando o envio tem cara de robô: o campo-isca (invisível para pessoas e leitores de tela) veio
 * preenchido. Sem captcha e sem JavaScript; as outras defesas são o limite por origem, o intervalo por e-mail
 * e, principalmente, a confirmação por e-mail (sem o clique, ninguém entra na lista).
 */
export function looksLikeSpam(honeypot: unknown): boolean {
  return typeof honeypot === "string" && honeypot.trim() !== "";
}

export function inCooldown(lastEmailAt: Date | null | undefined, now: Date): boolean {
  return Boolean(lastEmailAt && now.getTime() - lastEmailAt.getTime() < POLICY.emailCooldownMs);
}

export function retentionCutoff(now: Date): Date {
  return new Date(now.getTime() - POLICY.retentionDays * DAY);
}
