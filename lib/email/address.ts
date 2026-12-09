/**
 * Validação de endereço de e-mail, usada pela newsletter e pelo contato. Pragmática: a prova real é o e-mail
 * chegar. Recusa espaços, falta de @ e de domínio. Normaliza para minúsculas, sem espaços nas pontas.
 */

export const MAX_EMAIL_LENGTH = 254;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

export function normalizeEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const email = raw.trim().toLowerCase();
  if (email.length === 0 || email.length > MAX_EMAIL_LENGTH) return null;
  return EMAIL_PATTERN.test(email) ? email : null;
}
