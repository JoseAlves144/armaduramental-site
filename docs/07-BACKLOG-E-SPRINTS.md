# 07 · Backlog e Sprints

> versão: v1 · status: PROPOSTA · 2026-12-04
> Prioridade: **P0** = sem isso não lança · **P1** = lançamento completo · **P2** = crescimento · **P3** = futuro.
> Esforço: P (≤ ½ dia) · M (1–2 dias) · G (3+ dias). Cada sprint termina com a revisão de qualidade do doc 06,
> uma revisão crítica e sugestões de refatoração, como no app.

## Por que esta ordem

A campanha **Protocolo 2027** já está no ar, e o link da bio hoje passa por Linktree → Google Forms → PDF.
Por isso o primeiro valor de negócio é **`/comece` + captura de e-mail + 1º artigo**: tira o lead do Google
Forms, passa a medir os cliques da bio e cria a base de SEO. O resto do ecossistema vem em camadas.

## Sprints

| Sprint                              | Entrega                                                       | Itens       | Resultado visível                         |
| ----------------------------------- | ------------------------------------------------------------- | ----------- | ----------------------------------------- |
| **S0** Fundação                     | Repositório, stack, CI, tokens                                | S-01 a S-06 | Site "em construção" no domínio, CI verde |
| **S1** Design system + casca        | Componentes, layout, Home com dados de exemplo, SEO base      | S-07 a S-14 | Home navegável com Lighthouse ≥ 95        |
| **S2** CMS + Blog                   | Payload, artigo completo, categorias, 3 artigos da pauta      | S-15 a S-23 | Blog real administrável sem código        |
| **S3** Funil (**MVP público**)      | `/comece`, newsletter com double opt-in, isca Protocolo, LGPD | S-24 a S-30 | Link da bio aponta para o site            |
| **S4** Biblioteca + Vídeos          | Livros, sincronização com o YouTube, relacionamentos          | S-31 a S-35 | Ecossistema conectado                     |
| **S5** Aplicativo + Sobre + Contato | Página do app, roadmap, FAQ, lista de espera                  | S-36 a S-40 | Funil do app pronto para o beta           |
| **S6** Busca + Ferramentas          | Busca, 1ª ferramenta gratuita, RSS, arquivo da newsletter     | S-41 a S-45 | Autoridade e retenção                     |
| **S7** Membros (estrutura)          | Login, perfil, comentários e avaliações por _flag_            | S-46 a S-50 | Base da Área Premium                      |
| **S8** Loja                         | Produtos, checkout (gateway a decidir), entrega digital       | S-51 a S-54 | Primeira venda possível                   |
| **S9+** Premium e IA                | Cursos, biblioteca premium, painel, recursos de IA (doc 08)   | —           | Monetização recorrente                    |

## Backlog detalhado

### S0 · Fundação

| ID   | Item                                                                                                 | Prior. | Esf. |
| ---- | ---------------------------------------------------------------------------------------------------- | ------ | ---- |
| S-01 | Criar repositório GitHub `armadura-mental-site` + projeto Next.js/TS strict/Tailwind/ESLint/Prettier | P0     | P    |
| S-02 | Estrutura de pastas do doc 01 + regras de import (eslint-plugin-boundaries)                          | P0     | P    |
| S-03 | `tokens.json` → `tokens.css` (script) com a paleta do app                                            | P0     | P    |
| S-04 | Vitest, Playwright + axe e Lighthouse CI (com orçamento de JS) no GitHub Actions                     | P0     | M    |
| S-05 | Projeto na Vercel + domínio + previews por PR                                                        | P0     | P    |
| S-06 | Cabeçalhos de segurança, `robots` provisório (noindex até o lançamento)                              | P0     | P    |

### S1 · Design system e casca

| ID   | Item                                                                            | Prior. | Esf. |
| ---- | ------------------------------------------------------------------------------- | ------ | ---- |
| S-07 | Fontes self-hosted (Sora, Inter, Cormorant)                                     | P0     | P    |
| S-08 | Button, Badge, Card, Input, Checkbox, Alert, ProgressBar, Accordion, Breadcrumb | P0     | M    |
| S-09 | Crest (SVG do brasão do app), favicons, manifest                                | P0     | P    |
| S-10 | Header (menu celular), Footer completo, skip link, 404 e páginas de erro        | P0     | M    |
| S-11 | Home com todas as seções usando dados de exemplo atrás dos repositórios         | P0     | M    |
| S-12 | Lib de SEO: metadata padrão, JSON-LD Organization/WebSite, OG image dinâmica    | P0     | M    |
| S-13 | Página `/design-system` interna (noindex) com todos os componentes              | P1     | P    |
| S-14 | README de cada componente com equivalente no app                                | P1     | P    |

### S2 · CMS e Blog

| ID   | Item                                                                                  | Prior. | Esf. |
| ---- | ------------------------------------------------------------------------------------- | ------ | ---- |
| S-15 | Payload no app + Postgres + armazenamento de mídia + admin em pt-BR                   | P0     | M    |
| S-16 | Coleções Article, Category, Tag, Author, Media, Redirect (doc 05)                     | P0     | M    |
| S-17 | Blocos do editor: Resposta curta, Referência, Missão de hoje, CTA do app, Embed       | P0     | M    |
| S-18 | Página de artigo: índice automático, tempo de leitura, barra de leitura, compartilhar | P0     | M    |
| S-19 | Relacionados automáticos (categoria + tags) e manuais                                 | P1     | P    |
| S-20 | Listagem do blog, categorias, tags, paginação, breadcrumb                             | P0     | M    |
| S-21 | JSON-LD Article/FAQ/Breadcrumb, sitemap dinâmico, revalidação ao publicar             | P0     | M    |
| S-22 | Prévia de rascunho (draft mode) no admin                                              | P1     | P    |
| S-23 | Publicar os artigos 07/12, 14/12 e 21/12 da pauta (texto vem da Marca)                | P0     | M    |

### S3 · Funil: MVP público

| ID   | Item                                                                      | Prior. | Esf. |
| ---- | ------------------------------------------------------------------------- | ------ | ---- |
| S-24 | Subscriber + ConsentRecord + Server Action com anti-spam e limite de taxa | P0     | M    |
| S-25 | Integração com o provedor de e-mail (decisão D4) + double opt-in          | P0     | M    |
| S-26 | LeadMagnet: entrega do PDF Protocolo 2027 por e-mail                      | P0     | P    |
| S-27 | Página `/comece` (substitui o Linktree) com eventos de clique             | P0     | P    |
| S-28 | Política de privacidade, termos, `/lgpd` com pedido de exclusão           | P0     | M    |
| S-29 | Analytics sem cookies + Search Console + liberar indexação                | P0     | P    |
| S-30 | Sobre (manifesto), versão mínima                                          | P1     | P    |

### S4 a S8 (resumo, detalhar ao iniciar cada sprint)

S-31 Book + página de livro · S-32 Biblioteca com filtros · S-33 Sincronização YouTube (job agendado) ·
S-34 Página de vídeo + VideoObject · S-35 Relacionamentos cruzados nos 4 tipos ·
S-36 AppFeature + página do app · S-37 Roadmap e FAQ · S-38 Lista de espera do app · S-39 Contato ·
S-40 Comunidade (página informativa) · S-41 Gerar `Color.kt` a partir de `tokens.json` ·
S-42 Busca (Postgres FTS) · S-43 Ferramenta "calculadora de 66 dias" · S-44 RSS · S-45 Arquivo da
newsletter · S-46 Auth de membros · S-47 Middleware `/membros` · S-48 Painel vazio · S-49 Comentários com
moderação · S-50 Avaliações de livros · S-51 Product · S-52 Checkout · S-53 Entrega digital · S-54 Recibos.

## Definição de pronto (vale para todo item)

Código revisado · testes passando · Lighthouse ≥ 95 nas páginas afetadas · 0 erro axe sério ·
celular/tablet/desktop conferidos por screenshot (Playwright) · documentação atualizada · deploy de preview
aprovado por você.
