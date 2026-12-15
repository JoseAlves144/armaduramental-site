/** Ferramentas gratuitas (S6). Cada uma tem página própria em /ferramentas/[slug] e pode apontar artigos. */
export interface Tool {
  slug: string;
  name: string;
  description: string;
  /** Artigos que mostram a ferramenta no fim do texto. */
  relatedArticleSlugs: readonly string[];
  /** Texto do link no fim dos artigos relacionados. */
  cta: string;
}

export const TOOLS: readonly Tool[] = [
  {
    slug: "66-dias",
    name: "Calculadora de 66 dias",
    description:
      "Escolha um hábito e a data de início: veja o seu dia 66, a faixa real do estudo e um calendário para imprimir e marcar.",
    relatedArticleSlugs: ["quanto-tempo-leva-para-formar-um-habito"],
    cta: "Calcular o meu dia 66 →",
  },
  {
    slug: "mural-do-plano",
    name: "Mural do Plano 2027",
    description:
      "Modelo A4 para imprimir: desejo, obstáculo, plano “se… então…” e processo. Download direto, sem cadastro.",
    relatedArticleSlugs: ["pensamento-positivo-atrapalha-metodo-woop"],
    cta: "Baixar o modelo para imprimir →",
  },
];

export function toolHref(tool: Pick<Tool, "slug">): string {
  return `/ferramentas/${tool.slug}`;
}

export function toolForArticle(articleSlug: string): Tool | undefined {
  return TOOLS.find((tool) => tool.relatedArticleSlugs.includes(articleSlug));
}
