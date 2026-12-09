/**
 * Configuração do envio de e-mails (newsletter e LGPD), derivada das variáveis de ambiente. Função pura.
 *
 * - Produção da Vercel: só envia com BREVO_API_KEY + NEWSLETTER_SENDER_EMAIL. Sem eles, as inscrições ficam
 *   fechadas e o formulário diz isso (nunca finge que enviou).
 * - Local e CI (fora da Vercel): sem chave, os e-mails são impressos no terminal ("console"), para testar o
 *   fluxo inteiro sem conta no provedor.
 * - Previews da Vercel sem chave: fechado, para nunca gravar inscrições que ninguém recebe.
 */

import { DEFAULT_CONTACT_EMAIL } from "@/lib/site/legal";

type Env = Record<string, string | undefined>;

export type EmailTransport = "brevo" | "console" | "disabled";

export interface EmailConfig {
  transport: EmailTransport;
  apiKey?: string;
  /** Lista do Brevo da carta semanal (opcional: sem ela, o contato é criado sem lista). */
  listId?: number;
  /** Lista do Brevo do app (S5): lançamento e convites do beta. */
  appListId?: number;
  sender: { name: string; email: string };
  /** Endereço que recebe respostas e pedidos de LGPD. */
  replyTo: string;
}

export const DEFAULT_SENDER = { name: "Armadura Mental", email: "carta@armaduramental.com" };

function positiveInt(raw: string | undefined): number | undefined {
  const value = Number.parseInt(raw ?? "", 10);
  return Number.isFinite(value) && value > 0 ? value : undefined;
}

export function resolveEmailConfig(env: Env): EmailConfig {
  const apiKey = env.BREVO_API_KEY?.trim() || undefined;
  const senderEmail = env.NEWSLETTER_SENDER_EMAIL?.trim() || undefined;
  const listId = positiveInt(env.BREVO_LIST_ID);
  const appListId = positiveInt(env.BREVO_APP_LIST_ID);
  const replyTo = env.CONTACT_EMAIL?.trim() || DEFAULT_CONTACT_EMAIL;
  const sender = { name: DEFAULT_SENDER.name, email: senderEmail ?? DEFAULT_SENDER.email };

  let transport: EmailTransport;
  if (apiKey && senderEmail) transport = "brevo";
  else if (env.VERCEL_ENV === undefined) transport = "console";
  else transport = "disabled";

  return {
    transport,
    apiKey: transport === "brevo" ? apiKey : undefined,
    listId,
    appListId,
    sender,
    replyTo,
  };
}
