import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from "payload";
import { revalidateTag } from "next/cache";

/**
 * Ao salvar no painel, marca o cache do site como desatualizado (perfil "max": o visitante recebe a versão
 * anterior enquanto a nova é gerada, sem espera). Fora do Next (scripts de migração e seed) não há cache.
 */
export function revalidate(...tags: string[]) {
  const run = () => {
    for (const tag of tags) {
      try {
        revalidateTag(tag, "max");
      } catch {
        // Executado fora de uma requisição do Next (CLI): nada a invalidar.
      }
    }
  };
  const afterChange: CollectionAfterChangeHook = ({ doc }) => {
    run();
    return doc;
  };
  const afterDelete: CollectionAfterDeleteHook = ({ doc }) => {
    run();
    return doc;
  };
  return { afterChange: [afterChange], afterDelete: [afterDelete] };
}
