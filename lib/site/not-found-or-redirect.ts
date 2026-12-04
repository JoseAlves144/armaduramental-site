import { notFound, permanentRedirect, redirect } from "next/navigation";

/**
 * Antes do 404 de uma página do blog, consulta os redirecionamentos do painel (endereço antigo → novo).
 * Recebe a função de busca para não depender do CMS (lib não importa services).
 */
export async function notFoundOrRedirect(
  path: string,
  find: (path: string) => Promise<{ to: string; permanent: boolean } | null>,
): Promise<never> {
  const rule = await find(path);
  if (rule && rule.to !== path) {
    if (rule.permanent) permanentRedirect(rule.to);
    redirect(rule.to);
  }
  notFound();
}
