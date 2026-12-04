import { payloadClient } from "./client";

/** Confere, pelos cookies da requisição, se quem pede está logado no painel do CMS. */
export async function isTeamMember(requestHeaders: Headers): Promise<boolean> {
  const payload = await payloadClient();
  const { user } = await payload.auth({ headers: requestHeaders });
  return Boolean(user);
}
