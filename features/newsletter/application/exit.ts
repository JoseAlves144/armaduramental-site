import { signToken, verifyToken } from "@/lib/security/tokens";
import { deletionEmail } from "../domain/emails";
import { failure, type FormState, success } from "../domain/form-state";
import { findLeadMagnet, type DownloadGrant, type LeadMagnet } from "../domain/lead-magnet";
import { inCooldown, POLICY, retentionCutoff } from "../domain/policy";
import type { NewsletterDeps } from "../domain/ports";
import { anonymousEmail, normalizeEmail, type Subscriber } from "../domain/subscriber";

const LEAVE_ALL = { lists: [], pendingLists: [], betaTester: false };

export const EXIT_MESSAGES = {
  unsubscribed:
    "Pronto. Você saiu das listas da Armadura Mental (carta semanal e lista do app) e não vai receber mais nenhum e-mail nosso. Se mudar de ideia, é só se inscrever de novo.",
  linkInvalid: "Este link não é válido. Se quiser sair da lista, use o link no fim de qualquer carta.",
  invalidEmail: "Digite um e-mail válido, como voce@email.com.",
  deletionRequested:
    "Pedido recebido. Se este e-mail estiver na nossa base, enviamos um link para confirmar a exclusão. Ele vale por 24 horas.",
  deletionLinkInvalid: "Este link venceu ou não é válido. Faça um novo pedido na página de LGPD.",
  deleted:
    "Pronto. Seus dados foram excluídos da newsletter, da lista do app e do provedor de envio. Guardamos só o registro anônimo do consentimento, como a lei exige.",
  sendFailed: "Não conseguimos enviar o e-mail agora. Tente de novo em alguns minutos.",
} as const;

/** Saída de todas as listas: um clique, sem login e sem perguntas (o link é o mesmo em todos os e-mails). */
export async function unsubscribe(deps: NewsletterDeps, token: unknown): Promise<FormState> {
  const data = typeof token === "string" ? verifyToken<{ sid: string }>(token, deps.secret, "sair", deps.now()) : null;
  if (!data) return failure(EXIT_MESSAGES.linkInvalid, "saida-invalida");
  const subscriber = await deps.subscribers.findById(data.sid);
  // Já fora da lista (ou dados excluídos): para a pessoa, o resultado é o mesmo.
  if (!subscriber || subscriber.status === "descadastrado" || subscriber.status === "anonimizado") {
    return success(EXIT_MESSAGES.unsubscribed, { notice: "saiu" });
  }
  await deps.subscribers.update(subscriber.id, {
    status: "descadastrado",
    unsubscribedAt: deps.now(),
    ...LEAVE_ALL,
    confirmTokenHash: null,
    confirmTokenExpiresAt: null,
  });
  try {
    await deps.contacts.unsubscribe(subscriber.email);
  } catch (error) {
    deps.log("newsletter: falha ao descadastrar no provedor", error);
  }
  return success(EXIT_MESSAGES.unsubscribed, { notice: "saiu" });
}

/** Material liberado pelo link assinado, só para inscritos confirmados. */
export async function authorizeDownload(
  deps: NewsletterDeps,
  slug: string,
  token: unknown,
): Promise<LeadMagnet | null> {
  const magnet = findLeadMagnet(slug);
  if (!magnet || typeof token !== "string") return null;
  const grant = verifyToken<DownloadGrant>(token, deps.secret, "baixar", deps.now());
  if (!grant || grant.m !== magnet.slug) return null;
  const subscriber = await deps.subscribers.findById(grant.sid);
  return subscriber?.status === "confirmado" && subscriber.lists.includes("newsletter") ? magnet : null;
}

/** Pedido de exclusão (LGPD, art. 18): confirma por e-mail para ninguém apagar os dados de outra pessoa. */
export async function requestDeletion(deps: NewsletterDeps, rawEmail: unknown): Promise<FormState> {
  const email = normalizeEmail(rawEmail);
  if (!email) return failure(EXIT_MESSAGES.invalidEmail, "email");
  const subscriber = await deps.subscribers.findByEmail(email);
  const now = deps.now();
  if (!subscriber || inCooldown(subscriber.lastEmailAt, now))
    return success(EXIT_MESSAGES.deletionRequested, { notice: "pedido-recebido" });

  try {
    const expires = new Date(now.getTime() + POLICY.deletionLinkTtlMs);
    const token = signToken({ email }, deps.secret, "excluir-dados", expires);
    await deps.subscribers.update(subscriber.id, { lastEmailAt: now });
    await deps.mailer.send(deletionEmail(email, deps.links.deleteData(token)));
    return success(EXIT_MESSAGES.deletionRequested, { notice: "pedido-recebido" });
  } catch (error) {
    deps.log("lgpd: falha ao enviar o link de exclusão", error);
    return failure(EXIT_MESSAGES.sendFailed, "falha");
  }
}

async function anonymize(deps: NewsletterDeps, subscriber: Subscriber): Promise<void> {
  const realEmail = subscriber.email; // guardado antes: depois do update, o e-mail já é o anônimo
  await deps.subscribers.update(subscriber.id, {
    email: anonymousEmail(subscriber.id),
    status: "anonimizado",
    ...LEAVE_ALL,
    confirmTokenHash: null,
    confirmTokenExpiresAt: null,
    lastEmailAt: null,
  });
  try {
    await deps.contacts.remove(realEmail);
  } catch (error) {
    deps.log("lgpd: falha ao apagar o contato no provedor", error);
  }
}

export async function executeDeletion(deps: NewsletterDeps, token: unknown): Promise<FormState> {
  const data =
    typeof token === "string" ? verifyToken<{ email: string }>(token, deps.secret, "excluir-dados", deps.now()) : null;
  if (!data) return failure(EXIT_MESSAGES.deletionLinkInvalid, "exclusao-invalida");
  const subscriber = await deps.subscribers.findByEmail(data.email);
  if (subscriber && subscriber.status !== "anonimizado") await anonymize(deps, subscriber);
  return success(EXIT_MESSAGES.deleted, { notice: "dados-excluidos" });
}

/** Retenção (doc 05 §4): anonimiza descadastrados e pendentes sem confirmação há mais de 30 dias. */
export async function applyRetention(deps: NewsletterDeps): Promise<number> {
  const expired = await deps.subscribers.listExpired(retentionCutoff(deps.now()));
  for (const subscriber of expired) await anonymize(deps, subscriber);
  return expired.length;
}
