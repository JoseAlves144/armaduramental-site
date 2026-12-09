/**
 * Textos de consentimento (LGPD). O texto exato que a pessoa aceitou é gravado no ConsentRecord, com a versão.
 * Mudou o texto? Crie uma versão nova: os registros antigos continuam provando o que foi aceito na época.
 */

import type { ListId } from "./subscriber";

export type ConsentPurpose = ListId;

export interface ConsentText {
  purpose: ConsentPurpose;
  version: string;
  text: string;
}

export const NEWSLETTER_CONSENT: ConsentText = {
  purpose: "newsletter",
  version: "2026-12-05",
  text: "Concordo em receber e-mails da Armadura Mental (o Protocolo de 30 dias e a carta semanal) e li a Política de Privacidade. Posso sair quando quiser.",
};

export const APP_CONSENT: ConsentText = {
  purpose: "app",
  version: "2026-12-09",
  text: "Concordo em receber e-mails da Armadura Mental sobre o aplicativo (o aviso de lançamento e, se eu pedir, o convite para o beta) e li a Política de Privacidade. Posso sair quando quiser.",
};

export function consentFor(list: ListId): ConsentText {
  return list === "app" ? APP_CONSENT : NEWSLETTER_CONSENT;
}
