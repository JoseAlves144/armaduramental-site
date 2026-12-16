import { headers } from "next/headers";
import type { NewsletterDeps } from "@/features/newsletter";
import { resolvePayloadSecret } from "@/lib/cms/env";
import { resolveEmailConfig } from "@/lib/email/config";
import { site } from "@/lib/site/config";
import { newsletterServices } from "@/services";

/**
 * Raiz de composição da newsletter: escolhe banco, envio e endereços dos links.
 *
 * Endereço base dos links dos e-mails: na Vercel é sempre a URL configurada do site (nunca o cabeçalho Host,
 * que um atacante poderia forjar para mandar a uma vítima um link apontando para outro site). Só no computador
 * local e no CI, onde nenhum e-mail real sai, usa o endereço da própria requisição.
 */
export const emailConfig = resolveEmailConfig(process.env);
const services = newsletterServices(emailConfig);

export const newsletterEnabled = services.enabled;

async function linkBase(): Promise<string> {
  if (process.env.VERCEL_ENV) return site.url;
  const requestHeaders = await headers();
  const host = requestHeaders.get("host");
  return host ? `${requestHeaders.get("x-forwarded-proto") ?? "http"}://${host}` : site.url;
}

export async function newsletterDeps(): Promise<NewsletterDeps> {
  const base = await linkBase();
  const link = (path: string) => (token: string) => `${base}${path}?token=${encodeURIComponent(token)}`;
  return {
    ...services,
    links: {
      confirm: link("/newsletter/confirmar"),
      unsubscribe: link("/newsletter/sair"),
      download: link("/materiais/protocolo-30-dias/baixar"),
      deleteData: link("/lgpd/excluir"),
    },
    secret: resolvePayloadSecret(process.env),
    now: () => new Date(),
    log: (message, error) => console.error(`[newsletter] ${message}`, error instanceof Error ? error.message : error),
  };
}

/**
 * IP de quem enviou (Vercel: x-forwarded-for), só usado com hash para limitar tentativas. Idioma do navegador e
 * país da conexão (x-vercel-ip-country) servem só como sinal anti-robô e não são gravados.
 */
export async function requestOrigin(): Promise<{
  ip: string;
  userAgent: string;
  acceptLanguage: string | null;
  country: string | null;
}> {
  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim();
  return {
    ip: requestHeaders.get("x-real-ip") || forwarded || "desconhecido",
    userAgent: requestHeaders.get("user-agent") ?? "",
    acceptLanguage: requestHeaders.get("accept-language"),
    country: requestHeaders.get("x-vercel-ip-country"),
  };
}
