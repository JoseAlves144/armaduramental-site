# Catálogo de componentes — design system "Forja"

Vitrine viva: `npm run build && npm run start`, depois abra `/design-system` (página interna, fora do Google).
Regras gerais: componentes usam só **cores semânticas** (`bg-canvas`, `text-ink`, `bg-accent`…), nunca a
paleta crua; nenhum componente conhece domínio (artigo, livro…), isso fica em `features/`.

| Componente                                      | Arquivo                        | Variantes e estados                                                                  | Acessibilidade                                                                    | Equivalente no app        |
| ----------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- | ------------------------- |
| `Button`                                        | `ui/Button.tsx`                | primary (1 por seção), secondary, ghost · md, lg · desabilitado · vira link com href | alvo ≥ 44 px; link externo com `rel=noopener`; foco visível global                | `AmPrimaryButton`         |
| `AppLink`                                       | `ui/AppLink.tsx`               | —                                                                                    | pré-carrega só rotas que existem (`lib/site/routes.ts`)                           | —                         |
| `Badge`                                         | `ui/Badge.tsx`                 | tag (categoria · atributo), status, accent                                           | texto, não só cor                                                                 | `AmChip`                  |
| `Card` (+ `CardMedia`, `CardBody`, `CardTitle`) | `ui/Card.tsx`                  | hover no cartão inteiro                                                              | um único link (o título) esticado sobre o cartão; leitor de tela lê só o título   | `GlassCard`               |
| `Field`, `Input`, `Textarea`, `Checkbox`        | `ui/Field.tsx`                 | padrão · dica · erro · desabilitado                                                  | rótulo sempre visível; erro ligado por `aria-describedby` e anunciado (aria-live) | `AmTextField`, `AmSwitch` |
| `Alert`                                         | `ui/Alert.tsx`                 | info, success, warning, danger (com título opcional)                                 | `role=alert` só em erro; demais `status`; ícone decorativo                        | —                         |
| `ProgressBar`                                   | `ui/ProgressBar.tsx`           | com rótulo · decorativa · animada uma vez                                            | `role=progressbar` com valor; decorativa fica `aria-hidden`; respeita movimento   | `AnimatedStatBar`         |
| `Accordion`                                     | `ui/Accordion.tsx`             | lista de perguntas                                                                   | `details/summary` nativo: teclado e leitor de tela sem JavaScript                 | —                         |
| `Breadcrumb`                                    | `ui/Breadcrumb.tsx`            | —                                                                                    | `nav` + lista ordenada + `aria-current`; gera JSON-LD BreadcrumbList              | —                         |
| `Section`, `SectionHeader`, `EmptyState`        | `ui/Section.tsx`               | tom canvas ou deep · com ação "ver todos"                                            | cada seção ligada ao seu título (`aria-labelledby`)                               | `AmEmptyState`            |
| `Crest`                                         | `brand/Crest.tsx`              | marca d'água, assinatura, ícone                                                      | decorativo por padrão; com `title` vira imagem nomeada                            | `ArmorCrest`              |
| `SiteHeader`                                    | `layout/SiteHeader.tsx`        | desktop (menu em linha) · celular (menu em popover nativo)                           | Esc fecha; foco volta ao botão; links fecham o menu ao navegar                    | `AmTopAppBar` (conceito)  |
| `SiteFooter`                                    | `layout/SiteFooter.tsx`        | convite da newsletter + 4 colunas                                                    | cada coluna é um `nav` nomeado                                                    | —                         |
| `SkipLink`                                      | `layout/SkipLink.tsx`          | —                                                                                    | primeiro item do Tab; leva ao `<main id="conteudo">`                              | —                         |
| `UnderConstruction`                             | `layout/UnderConstruction.tsx` | página única de pré-lançamento (só na produção até a S3)                             | —                                                                                 | —                         |
| `JsonLd`                                        | `seo/JsonLd.tsx`               | —                                                                                    | escapa `<` para não fechar a tag `<script>`                                       | —                         |

Componentes de domínio ficam nas features: `ArticleCard`, `ArticleCover`, `CategoryChips` (blog),
`BookShelf` (books), `VideoCard` (videos), `AppShowcase` (app-showcase), `NewsletterSignup` (newsletter).

**Ainda não existem** (entram quando a página que os usa nascer): `Pagination`, `Tabs`, `Sheet` (índice do
artigo no celular), `LiteYouTube` (S4), blocos do editor (S2).
