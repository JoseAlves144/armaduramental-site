/**
 * Textos de consentimento (LGPD). O texto exato que a pessoa aceitou é gravado no ConsentRecord, com a versão.
 * Mudou o texto? Crie uma versão nova: os registros antigos continuam provando o que foi aceito na época.
 */

export type ConsentPurpose = "newsletter";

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
