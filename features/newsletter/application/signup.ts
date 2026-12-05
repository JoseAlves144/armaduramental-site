import { hashIp, hashToken, randomToken, signToken } from "@/lib/security/tokens";
import { NEWSLETTER_CONSENT } from "../domain/consent";
import { confirmationEmail, welcomeEmail } from "../domain/emails";
import { failure, type FormState, success } from "../domain/form-state";
import { PROTOCOLO_30_DIAS, type DownloadGrant } from "../domain/lead-magnet";
import { inCooldown, looksLikeSpam, POLICY } from "../domain/policy";
import type { NewsletterDeps } from "../domain/ports";
import { normalizeEmail, normalizeSource, type Subscriber } from "../domain/subscriber";

export const MESSAGES = {
  closed: "As inscrições abrem em breve. Enquanto isso, o Protocolo de 30 dias está no link da bio do @armaduramental.",
  invalidEmail: "Digite um e-mail válido, como voce@email.com.",
  consentRequired: "Para receber o Protocolo, marque a caixa de consentimento.",
  tooMany: "Muitas tentativas a partir desta conexão. Tente de novo daqui a uma hora.",
  sendFailed: "Não conseguimos enviar o e-mail agora. Tente de novo em alguns minutos.",
  sent: "Pronto. Enviamos um link de confirmação para o seu e-mail. Confira a caixa de entrada (e o spam).",
  linkInvalid:
    "Este link já foi usado ou não é válido. Se você já confirmou, o Protocolo está no seu e-mail. Se não, inscreva-se de novo.",
  linkExpired: "Este link venceu. Inscreva-se de novo para receber um link novo.",
  confirmed: "Inscrição confirmada. Enviamos o Protocolo para o seu e-mail, e você também pode baixá-lo agora.",
} as const;

export interface SubscribeInput {
  email: unknown;
  consent: unknown;
  honeypot: unknown;
  source: unknown;
  ip: string;
  userAgent: string;
}

/** Link de download assinado para o material principal. */
export function downloadLink(deps: NewsletterDeps, subscriberId: string): string {
  const grant: DownloadGrant = { sid: subscriberId, m: PROTOCOLO_30_DIAS.slug };
  const expires = new Date(deps.now().getTime() + POLICY.downloadLinkTtlMs);
  return deps.links.download(signToken(grant, deps.secret, "baixar", expires));
}

export function unsubscribeLink(deps: NewsletterDeps, subscriberId: string): string {
  const expires = new Date(deps.now().getTime() + POLICY.unsubscribeLinkTtlMs);
  return deps.links.unsubscribe(signToken({ sid: subscriberId }, deps.secret, "sair", expires));
}

/**
 * Inscrição com double opt-in (S-24/S-25). A resposta é a mesma para e-mail novo, pendente ou já confirmado:
 * o formulário não revela quem está na lista.
 */
export async function subscribe(deps: NewsletterDeps, input: SubscribeInput): Promise<FormState> {
  if (!deps.enabled) return failure(MESSAGES.closed, "fechado");
  const now = deps.now();

  // Robô: finge que deu certo e não faz nada (não ensina o robô a passar pelo filtro).
  if (looksLikeSpam(input.honeypot)) {
    return success(MESSAGES.sent, { notice: "enviado" });
  }

  const email = normalizeEmail(input.email);
  if (!email) return failure(MESSAGES.invalidEmail, "email");
  if (input.consent !== "on") return failure(MESSAGES.consentRequired, "consentimento");

  const ipHash = hashIp(input.ip, deps.secret);
  const hourAgo = new Date(now.getTime() - 60 * 60_000);
  if ((await deps.subscribers.countConsentsSince(ipHash, hourAgo)) >= POLICY.maxSignupsPerIpPerHour) {
    return failure(MESSAGES.tooMany, "limite");
  }

  const source = normalizeSource(input.source);
  const existing = await deps.subscribers.findByEmail(email);
  if (existing && inCooldown(existing.lastEmailAt, now)) return success(MESSAGES.sent, { notice: "enviado" });

  try {
    let subscriber: Subscriber;
    if (existing?.status === "confirmado") {
      // Já inscrito: reenvia o material (quem pede de novo geralmente perdeu o e-mail).
      subscriber = await deps.subscribers.update(existing.id, { lastEmailAt: now });
      await deps.mailer.send(
        welcomeEmail(email, downloadLink(deps, subscriber.id), unsubscribeLink(deps, subscriber.id)),
      );
    } else {
      const token = randomToken();
      const patch = {
        status: "pendente" as const,
        source,
        confirmTokenHash: hashToken(token),
        confirmTokenExpiresAt: new Date(now.getTime() + POLICY.confirmLinkTtlMs),
        unsubscribedAt: null,
        lastEmailAt: now,
      };
      subscriber = existing
        ? await deps.subscribers.update(existing.id, patch)
        : await deps.subscribers.create({ email, ...patch });
      await deps.mailer.send(confirmationEmail(email, deps.links.confirm(token)));
    }
    await deps.subscribers.addConsent({
      subscriberId: subscriber.id,
      consent: NEWSLETTER_CONSENT,
      ipHash,
      userAgent: input.userAgent.slice(0, 160),
    });
    return success(MESSAGES.sent, { notice: "enviado" });
  } catch (error) {
    deps.log("newsletter: falha ao inscrever", error);
    return failure(MESSAGES.sendFailed, "falha");
  }
}

/** Confirmação (double opt-in): ativa o inscrito, envia ao provedor e entrega o material. */
export async function confirm(deps: NewsletterDeps, token: unknown): Promise<FormState> {
  if (!deps.enabled) return failure(MESSAGES.closed, "fechado");
  if (typeof token !== "string" || token.length < 20 || token.length > 200)
    return failure(MESSAGES.linkInvalid, "link-invalido");

  const subscriber = await deps.subscribers.findByConfirmTokenHash(hashToken(token));
  if (!subscriber || subscriber.status !== "pendente") return failure(MESSAGES.linkInvalid, "link-invalido");
  const now = deps.now();
  if (!subscriber.confirmTokenExpiresAt || subscriber.confirmTokenExpiresAt.getTime() <= now.getTime()) {
    return failure(MESSAGES.linkExpired, "link-vencido");
  }

  await deps.subscribers.update(subscriber.id, {
    status: "confirmado",
    confirmedAt: now,
    confirmTokenHash: null,
    confirmTokenExpiresAt: null,
    lastEmailAt: now,
  });

  // A confirmação vale mesmo se o provedor falhar: o inscrito está no banco e o material aparece na tela.
  try {
    await deps.contacts.addConfirmed(subscriber.email, { source: subscriber.source });
  } catch (error) {
    deps.log("newsletter: falha ao enviar contato ao provedor", error);
  }
  const download = downloadLink(deps, subscriber.id);
  try {
    await deps.mailer.send(welcomeEmail(subscriber.email, download, unsubscribeLink(deps, subscriber.id)));
  } catch (error) {
    deps.log("newsletter: falha ao enviar boas-vindas", error);
  }
  return success(MESSAGES.confirmed, { link: { href: download, label: "Baixar o Protocolo (PDF)" } });
}
