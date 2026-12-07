import { site } from "./config";
import { isLiveRoute } from "./routes";

/**
 * Decide se um link interno pode aparecer. Nas prévias (local, CI sem flag, previews da Vercel) o site mostra a
 * navegação completa, inclusive rotas de sprints futuras, para revisar o wireframe. No site público (indexável),
 * links para páginas que ainda não existem somem: um 404 no menu quebra a confiança do visitante e o rastreio do Google.
 * Links externos sempre aparecem.
 */
export function canLink(href: string, publicSite: boolean = site.indexable): boolean {
  if (!href.startsWith("/")) return true;
  return !publicSite || isLiveRoute(href);
}

/** Filtra itens de navegação com `href`, mantendo os que podem aparecer. */
export function linkableItems<T extends { href: string }>(
  items: readonly T[],
  publicSite: boolean = site.indexable,
): T[] {
  return items.filter((item) => canLink(item.href, publicSite));
}
