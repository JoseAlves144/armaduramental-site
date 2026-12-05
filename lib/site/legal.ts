/**
 * Dados das páginas legais (Política de Privacidade, Termos, LGPD). Função pura sobre o `env`.
 *
 * O e-mail de contato é o público da marca (armaduramental@gmail.com, definido em 05/12/2026). CONTACT_EMAIL
 * na Vercel troca sem mexer no código. O Direct do Instagram fica como segundo canal.
 */

type Env = Record<string, string | undefined>;

/** E-mail público de contato e de pedidos LGPD (não é segredo: aparece nas páginas legais). */
export const DEFAULT_CONTACT_EMAIL = "armaduramental@gmail.com";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface LegalInfo {
  /** Responsável pelo tratamento dos dados (controlador, LGPD art. 5º, VI). */
  controller: string;
  contactEmail: string;
  /** Segundo canal de atendimento. */
  fallbackChannel: { label: string; href: string };
  /** Versão vigente dos textos legais (AAAA-MM-DD). */
  updatedAt: string;
}

export function createLegalInfo(env: Env, instagram: string): LegalInfo {
  const email = env.CONTACT_EMAIL?.trim();
  const contactEmail = email && EMAIL.test(email) ? email : DEFAULT_CONTACT_EMAIL;
  return {
    controller: "Jose Alves, criador e responsável pela Armadura Mental",
    contactEmail,
    fallbackChannel: { label: "Direct do Instagram @armaduramental", href: instagram },
    updatedAt: "2026-12-05",
  };
}

export const legal = createLegalInfo(process.env, "https://www.instagram.com/armaduramental/");
