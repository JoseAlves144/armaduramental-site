/**
 * Dados das páginas legais (Política de Privacidade, Termos, LGPD). Função pura sobre o `env`.
 *
 * O e-mail de contato vem de CONTACT_EMAIL (variável da Vercel), para trocar sem mexer no código. Sem ele, o
 * canal de atendimento é o Direct do Instagram, que já existe e é atendido.
 */

type Env = Record<string, string | undefined>;

export interface LegalInfo {
  /** Responsável pelo tratamento dos dados (controlador, LGPD art. 5º, VI). */
  controller: string;
  contactEmail?: string;
  /** Canal usado quando não há e-mail configurado. */
  fallbackChannel: { label: string; href: string };
  /** Versão vigente dos textos legais (AAAA-MM-DD). */
  updatedAt: string;
}

export function createLegalInfo(env: Env, instagram: string): LegalInfo {
  const email = env.CONTACT_EMAIL?.trim();
  return {
    controller: "Jose Alves, criador e responsável pela Armadura Mental",
    contactEmail: email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined,
    fallbackChannel: { label: "Direct do Instagram @armaduramental", href: instagram },
    updatedAt: "2026-12-05",
  };
}

export const legal = createLegalInfo(process.env, "https://www.instagram.com/armaduramental/");
