import { cacheLife } from "next/cache";

/**
 * Ano exibido no rodapé. Com Cache Components, ler a hora atual durante a pré-renderização exige uma função
 * cacheada. Perfil "max": o valor muda raramente, então não força a página a se regenerar a cada 15 min
 * (o padrão). Toda publicação gera um build novo, que recalcula o ano.
 */
export async function getCopyrightYear(): Promise<number> {
  "use cache";
  cacheLife("max");
  return new Date().getUTCFullYear();
}
