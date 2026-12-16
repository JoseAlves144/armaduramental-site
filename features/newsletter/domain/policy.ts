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
  /**
   * Quem ainda não confirmou recebe no máximo um link de confirmação por dia. Protege a caixa de quem teve o
   * e-mail digitado por terceiros (ataque de "list bombing", visto em dez/2026).
   */
  pendingCooldownMs: 24 * HOUR,
  /** Máximo de inscrições por origem (IP com hash) por hora. */
  maxSignupsPerIpPerHour: 5,
  /** Teto do site inteiro: um ataque distribuído (muitos IPs) não consegue disparar mais e-mails do que isso. */
  maxSignupsPerHour: 20,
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

export function inCooldown(
  lastEmailAt: Date | null | undefined,
  now: Date,
  ms: number = POLICY.emailCooldownMs,
): boolean {
  return Boolean(lastEmailAt && now.getTime() - lastEmailAt.getTime() < ms);
}

/** Países de língua portuguesa (cabeçalho de país da Vercel, ISO 3166-1). */
const LUSOPHONE = new Set(["BR", "PT", "AO", "MZ", "CV", "GW", "ST", "TL"]);

/**
 * `true` quando o pedido não tem nenhum sinal do público do site (que é todo em português): o navegador não
 * aceita português E a conexão vem de fora dos países lusófonos. Os robôs do ataque de dez/2026 cadastravam
 * e-mails de outros países, em inglês. Sem os cabeçalhos (computador local, CI), não bloqueia.
 */
export function outsideAudience(
  acceptLanguage: string | null | undefined,
  country: string | null | undefined,
): boolean {
  if (!acceptLanguage || !country) return false;
  const speaksPortuguese = /(^|[\s,])pt([-_;,]|$)/i.test(acceptLanguage);
  return !speaksPortuguese && !LUSOPHONE.has(country.toUpperCase());
}

export function retentionCutoff(now: Date): Date {
  return new Date(now.getTime() - POLICY.retentionDays * DAY);
}
