/**
 * Navegação do site (doc 02 §2). Cabeçalho: no máximo 5 itens + 1 ação. Rodapé: 4 colunas.
 *
 * `sprint` indica quando a rota passa a existir. Itens ainda não construídos continuam no menu durante as prévias (para
 * revisar a navegação completa), mas levam à página 404 da marca até a sprint deles.
 */
export interface NavItem {
  label: string;
  href: string;
  /** Sprint em que a rota passa a existir (doc 07). */
  sprint: string;
  external?: boolean;
}

export const primaryNav: NavItem[] = [
  { label: "Blog", href: "/blog", sprint: "S2" },
  { label: "Biblioteca", href: "/biblioteca", sprint: "S4" },
  { label: "Vídeos", href: "/videos", sprint: "S4" },
  { label: "Aplicativo", href: "/aplicativo", sprint: "S5" },
  { label: "Sobre", href: "/sobre", sprint: "S3" },
];

export const primaryAction: NavItem = { label: "Protocolo gratuito", href: "/comece", sprint: "S3" };

export interface FooterColumn {
  title: string;
  items: NavItem[];
}

export function footerColumns(social: { instagram: string; youtube?: string }): FooterColumn[] {
  return [
    {
      title: "Conteúdo",
      items: [
        { label: "Blog", href: "/blog", sprint: "S2" },
        { label: "Biblioteca", href: "/biblioteca", sprint: "S4" },
        { label: "Vídeos", href: "/videos", sprint: "S4" },
        { label: "Ferramentas", href: "/ferramentas", sprint: "S6" },
      ],
    },
    {
      title: "Ecossistema",
      items: [
        { label: "Aplicativo", href: "/aplicativo", sprint: "S5" },
        { label: "Newsletter", href: "/newsletter", sprint: "S3" },
        { label: "Comunidade", href: "/comunidade", sprint: "S5" },
        { label: "Premium", href: "/premium", sprint: "S7" },
        { label: "Loja", href: "/loja", sprint: "S8" },
      ],
    },
    {
      title: "Marca",
      items: [
        { label: "Sobre", href: "/sobre", sprint: "S3" },
        { label: "Contato", href: "/contato", sprint: "S5" },
        { label: "Instagram", href: social.instagram, sprint: "S0", external: true },
        ...(social.youtube ? [{ label: "YouTube", href: social.youtube, sprint: "S4", external: true }] : []),
      ],
    },
    {
      title: "Legal",
      items: [
        { label: "Privacidade", href: "/politica-de-privacidade", sprint: "S3" },
        { label: "Termos de uso", href: "/termos-de-uso", sprint: "S3" },
        { label: "LGPD", href: "/lgpd", sprint: "S3" },
      ],
    },
  ];
}
