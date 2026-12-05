/**
 * Materiais entregues em troca do e-mail (iscas). O arquivo fica fora de `public/`: só baixa quem confirmou a
 * inscrição, por um link assinado. Hoje há um material; a lista cresce aqui (ou vira coleção do CMS quando
 * houver vários).
 */

export interface LeadMagnet {
  slug: string;
  title: string;
  description: string;
  /** Nome do arquivo dentro de content/materiais/. */
  file: string;
  downloadName: string;
}

export const PROTOCOLO_30_DIAS: LeadMagnet = {
  slug: "protocolo-30-dias",
  title: "Protocolo 2027: 30 dias de disciplina",
  description: "Um sistema de 30 dias, um passo por dia, para começar 2027 com consistência em vez de motivação.",
  file: "protocolo-2027-30-dias.pdf",
  downloadName: "Protocolo-2027-Armadura-Mental.pdf",
};

const LEAD_MAGNETS: readonly LeadMagnet[] = [PROTOCOLO_30_DIAS];

export function findLeadMagnet(slug: string): LeadMagnet | null {
  return LEAD_MAGNETS.find((magnet) => magnet.slug === slug) ?? null;
}

/** Dados assinados no link de download. */
export interface DownloadGrant {
  sid: string;
  m: string;
}
