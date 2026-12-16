import { hashIp, hashToken, randomToken, signToken } from "@/lib/security/tokens";
import { consentFor } from "../domain/consent";
import { appWelcomeEmail, confirmationEmail, welcomeEmail } from "../domain/emails";
import { failure, type FormState, success } from "../domain/form-state";
import { PROTOCOLO_30_DIAS, type DownloadGrant } from "../domain/lead-magnet";
import { inCooldown, looksLikeSpam, outsideAudience, POLICY } from "../domain/policy";
import type { NewsletterDeps } from "../domain/ports";
import {
  type ListId,
  mergeLists,
  normalizeEmail,
  normalizeList,
  normalizeSource,
  type Subscriber,
} from "../domain/subscriber";

export const MESSAGES = {
  closed: "As inscrições abrem em breve. Enquanto isso, o Protocolo de 30 dias está no link da bio do @armaduramental.",
  invalidEmail: "Digite um e-mail válido, como voce@email.com.",
  consentRequired: "Para se inscrever, marque a caixa de consentimento.",
  tooMany: "Muitas tentativas a partir desta conexão. Tente de novo daqui a uma hora.",
  busy: "Recebemos muitas inscrições agora. Tente de novo daqui a uma hora.",
  sendFailed: "Não conseguimos enviar o e-mail agora. Tente de novo em alguns minutos.",
  sent: "Pronto. Enviamos um link de confirmação para o seu e-mail. Confira a caixa de entrada (e o spam).",
  linkInvalid:
    "Este link já foi usado ou não é válido. Se você já confirmou, o Protocolo está no seu e-mail. Se não, inscreva-se de novo.",
  linkExpired: "Este link venceu. Inscreva-se de novo para receber um link novo.",
  confirmed: "Inscrição confirmada. Enviamos o Protocolo para o seu e-mail, e você também pode baixá-lo agora.",
  appConfirmed:
    "Pronto: você está na lista do app. Avisamos por e-mail quando ele chegar à Google Play (e enviamos o convite do beta, se você pediu).",
} as const;

export interface SubscribeInput {
  email: unknown;
  consent: unknown;
  honeypot: unknown;
  source: unknown;
  /** Lista pedida: "newsletter" (padrão) ou "app". */
  list?: unknown;
  /** Caixa "Quero testar o beta" (só na lista do app). */
  beta?: unknown;
  ip: string;
  userAgent: string;
  /** Cabeçalho Accept-Language do navegador (sinal de público; não é gravado). */
  acceptLanguage?: string | null;
  /** País da conexão (cabeçalho da Vercel; não é gravado). */
  country?: string | null;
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

/** E-mail de boas-vindas de cada lista. */
function welcomeFor(deps: NewsletterDeps, subscriber: Subscriber, list: ListId) {
  const leave = unsubscribeLink(deps, subscriber.id);
  return list === "app"
    ? appWelcomeEmail(subscriber.email, leave, subscriber.betaTester)
    : welcomeEmail(subscriber.email, downloadLink(deps, subscriber.id), leave);
}

/**
 * Inscrição com double opt-in (S-24/S-25), por lista (S-38). A resposta é a mesma para e-mail novo, pendente ou
 * já confirmado: o formulário não revela quem está em qual lista.
 *
 * - Já está na lista pedida: reenvia as boas-vindas (quem pede de novo geralmente perdeu o e-mail).
 * - Lista nova (mesmo para quem já confirmou outra): envia um link de confirmação. Ninguém entra numa lista
 *   só porque alguém digitou o e-mail dele.
 */
export async function subscribe(deps: NewsletterDeps, input: SubscribeInput): Promise<FormState> {
  if (!deps.enabled) return failure(MESSAGES.closed, "fechado");
  const now = deps.now();

  // Robô: finge que deu certo e não faz nada (não ensina o robô a passar pelo filtro).
  if (looksLikeSpam(input.honeypot) || outsideAudience(input.acceptLanguage, input.country)) {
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
  if ((await deps.subscribers.countConsentsSince(null, hourAgo)) >= POLICY.maxSignupsPerHour) {
    return failure(MESSAGES.busy, "limite");
  }

  const list = normalizeList(input.list);
  const wantsBeta = list === "app" && input.beta === "on";
  const source = normalizeSource(input.source);
  const existing = await deps.subscribers.findByEmail(email);
  if (existing && inCooldown(existing.lastEmailAt, now)) return success(MESSAGES.sent, { notice: "enviado" });
  // Ainda não confirmou: no máximo um link por dia (quem digita o e-mail de outra pessoa não lota a caixa dela).
  if (existing && existing.status !== "confirmado" && inCooldown(existing.lastEmailAt, now, POLICY.pendingCooldownMs)) {
    return success(MESSAGES.sent, { notice: "enviado" });
  }

  try {
    let subscriber: Subscriber;
    const confirmed = existing?.status === "confirmado";
    if (confirmed && existing.lists.includes(list)) {
      subscriber = await deps.subscribers.update(existing.id, {
        lastEmailAt: now,
        ...(wantsBeta ? { betaTester: true } : {}),
      });
      await deps.mailer.send(welcomeFor(deps, subscriber, list));
    } else {
      const token = randomToken();
      const confirmation = {
        confirmTokenHash: hashToken(token),
        confirmTokenExpiresAt: new Date(now.getTime() + POLICY.confirmLinkTtlMs),
        lastEmailAt: now,
        ...(wantsBeta ? { betaTester: true } : {}),
      };
      if (confirmed) {
        // Continua confirmado nas listas que já tem; a nova espera o clique.
        subscriber = await deps.subscribers.update(existing.id, {
          ...confirmation,
          pendingLists: mergeLists(existing.pendingLists, [list]),
        });
      } else {
        // Novo, pendente ou que saiu: recomeça como pendente (quem saiu não volta sozinho às listas antigas).
        const restart = {
          ...confirmation,
          status: "pendente" as const,
          source,
          lists: [],
          pendingLists: mergeLists(existing?.status === "pendente" ? existing.pendingLists : [], [list]),
          unsubscribedAt: null,
        };
        subscriber = existing
          ? await deps.subscribers.update(existing.id, restart)
          : await deps.subscribers.create({ email, ...restart });
      }
      await deps.mailer.send(confirmationEmail(email, deps.links.confirm(token), list));
    }
    await deps.subscribers.addConsent({
      subscriberId: subscriber.id,
      consent: consentFor(list),
      ipHash,
      userAgent: input.userAgent.slice(0, 160),
    });
    return success(MESSAGES.sent, { notice: "enviado" });
  } catch (error) {
    deps.log("newsletter: falha ao inscrever", error);
    return failure(MESSAGES.sendFailed, "falha");
  }
}

/** Listas que o clique de confirmação libera. Pendente antigo (antes das listas, S3) = newsletter. */
function listsToConfirm(subscriber: Subscriber): ListId[] {
  if (subscriber.pendingLists.length > 0) return subscriber.pendingLists;
  return subscriber.status === "pendente" ? ["newsletter"] : [];
}

/** Confirmação (double opt-in): ativa as listas pedidas, envia ao provedor e manda as boas-vindas. */
export async function confirm(deps: NewsletterDeps, token: unknown): Promise<FormState> {
  if (!deps.enabled) return failure(MESSAGES.closed, "fechado");
  if (typeof token !== "string" || token.length < 20 || token.length > 200)
    return failure(MESSAGES.linkInvalid, "link-invalido");

  const subscriber = await deps.subscribers.findByConfirmTokenHash(hashToken(token));
  const lists = subscriber && listsToConfirm(subscriber);
  if (!subscriber || !lists?.length || (subscriber.status !== "pendente" && subscriber.status !== "confirmado")) {
    return failure(MESSAGES.linkInvalid, "link-invalido");
  }
  const now = deps.now();
  if (!subscriber.confirmTokenExpiresAt || subscriber.confirmTokenExpiresAt.getTime() <= now.getTime()) {
    return failure(MESSAGES.linkExpired, "link-vencido");
  }

  const updated = await deps.subscribers.update(subscriber.id, {
    status: "confirmado",
    confirmedAt: subscriber.confirmedAt ?? now,
    lists: mergeLists(subscriber.lists, lists),
    pendingLists: [],
    confirmTokenHash: null,
    confirmTokenExpiresAt: null,
    lastEmailAt: now,
  });

  // A confirmação vale mesmo se o provedor falhar: o inscrito está no banco e o material aparece na tela.
  try {
    await deps.contacts.addConfirmed(updated.email, { source: updated.source, lists });
  } catch (error) {
    deps.log("newsletter: falha ao enviar contato ao provedor", error);
  }
  for (const list of lists) {
    try {
      await deps.mailer.send(welcomeFor(deps, updated, list));
    } catch (error) {
      deps.log(`newsletter: falha ao enviar boas-vindas (${list})`, error);
    }
  }
  if (!lists.includes("newsletter")) return success(MESSAGES.appConfirmed, { notice: "lista-app" });
  const download = downloadLink(deps, updated.id);
  return success(MESSAGES.confirmed, { link: { href: download, label: "Baixar o Protocolo (PDF)" } });
}
