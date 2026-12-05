/**
 * Configuração global do site, derivada das variáveis de ambiente.
 * Função pura (recebe o `env`) para ser testável sem mexer em `process.env`.
 */

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  /** URL canônica absoluta, sem barra final. */
  url: string;
  locale: "pt-BR";
  /**
   * Só `true` em produção com `SITE_INDEXABLE=true`. Previews da Vercel e o período "em construção" ficam
   * fora do Google (robots + X-Robots-Tag), para não indexar conteúdo provisório nem URLs duplicadas.
   */
  indexable: boolean;
  /**
   * Mostra o site completo (Home, menu, rodapé). Antes do lançamento, a produção da Vercel continua exibindo só a
   * página "em construção"; local, CI e previews mostram tudo, para revisar cada sprint.
   */
  showFullSite: boolean;
  social: { instagram: string; youtube?: string };
}

/** Domínio oficial (comprado em 05/12/2026). A Vercel redireciona armaduramental.com para o www. */
export const DEFAULT_SITE_URL = "https://www.armaduramental.com";

type Env = Record<string, string | undefined>;

export function resolveSiteUrl(env: Env): string {
  const explicit = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  // Previews da Vercel: usa a URL do próprio deploy para que canonical/OG apontem para ele.
  if (env.VERCEL_ENV === "preview" && env.VERCEL_URL) return `https://${env.VERCEL_URL}`;
  return DEFAULT_SITE_URL;
}

export function resolveIndexable(env: Env): boolean {
  const flag = env.SITE_INDEXABLE === "true";
  // Fora da Vercel (local, CI) vale só a flag; na Vercel, apenas o ambiente de produção pode ser indexado.
  const isProductionDeploy = env.VERCEL_ENV === undefined || env.VERCEL_ENV === "production";
  return flag && isProductionDeploy;
}

export function resolveShowFullSite(env: Env): boolean {
  return env.VERCEL_ENV !== "production" || resolveIndexable(env);
}

export function createSiteConfig(env: Env): SiteConfig {
  return {
    name: "Armadura Mental",
    tagline: "A motivação acaba. A disciplina permanece.",
    description:
      "Disciplina com método, não com motivação. Hábitos, foco, estudo e saúde explicados pela ciência do comportamento.",
    url: resolveSiteUrl(env),
    locale: "pt-BR",
    indexable: resolveIndexable(env),
    showFullSite: resolveShowFullSite(env),
    social: { instagram: "https://www.instagram.com/armaduramental/" },
  };
}

export const site = createSiteConfig(process.env);
