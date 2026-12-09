"use server";

import { redirect } from "next/navigation";
import {
  confirm,
  executeDeletion,
  type FormState,
  requestDeletion,
  subscribe,
  unsubscribe,
} from "@/features/newsletter";
import { newsletterDeps, requestOrigin } from "./deps";

/**
 * Ações do servidor dos formulários públicos. Não há login: a segurança está nos casos de uso (validação,
 * anti-spam, limite por origem, tokens assinados e de uso único). Toda entrada do FormData é tratada como
 * desconhecida (`unknown`) até ser validada.
 *
 * Todas terminam num redirecionamento para uma página de resultado: os formulários são HTML do servidor e não
 * carregam JavaScript de estado no navegador (o orçamento de JS vale para o site inteiro).
 */
function toNotice(state: FormState): never {
  redirect(`/aviso/${state.notice ?? "falha"}`);
}

export async function subscribeAction(formData: FormData): Promise<void> {
  const [deps, origin] = await Promise.all([newsletterDeps(), requestOrigin()]);
  const state = await subscribe(deps, {
    email: formData.get("email"),
    consent: formData.get("consentimento"),
    honeypot: formData.get("site"),
    source: formData.get("origem"),
    list: formData.get("lista"),
    beta: formData.get("beta"),
    ...origin,
  });
  toNotice(state);
}

/** Confirmado: vai para a página com o botão de download (o token de download segue no endereço). */
export async function confirmAction(formData: FormData): Promise<void> {
  const state = await confirm(await newsletterDeps(), formData.get("token"));
  const download = state.link ? new URL(state.link.href).searchParams.get("token") : null;
  if (state.status === "success" && download) {
    redirect(`/newsletter/confirmado?d=${encodeURIComponent(download)}`);
  }
  toNotice(state);
}

export async function unsubscribeAction(formData: FormData): Promise<void> {
  toNotice(await unsubscribe(await newsletterDeps(), formData.get("token")));
}

export async function requestDeletionAction(formData: FormData): Promise<void> {
  toNotice(await requestDeletion(await newsletterDeps(), formData.get("email")));
}

export async function executeDeletionAction(formData: FormData): Promise<void> {
  toNotice(await executeDeletion(await newsletterDeps(), formData.get("token")));
}
