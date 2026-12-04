# S1 — Design system + casca do site · Entrega

> Data: 2026-12-04 · Itens do backlog: S-07 a S-14 · Status: **concluída, aguarda revisão**

## 1. O que foi entregue

| Item  | Entrega                                                                                                                            |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------- |
| S-07  | Sora, Inter e Cormorant pelo `next/font` (baixadas no build e servidas do próprio domínio; Cormorant sem pré-carregamento)         |
| S-08  | Button, Badge, Card, Field/Input/Textarea/Checkbox, Alert, ProgressBar, Accordion, Breadcrumb, Section/SectionHeader/EmptyState    |
| S-09  | Brasão em SVG, ícone do navegador, ícone da Apple (PNG gerado), `manifest.webmanifest`                                             |
| S-10  | Cabeçalho (menu do celular com popover nativo, sem JavaScript próprio), rodapé completo, link "pular para o conteúdo", 404 e erro  |
| S-11  | Home com as 10 seções do wireframe usando dados de exemplo atrás de repositórios (`content/sample` → `services/sample` → features) |
| S-12  | Metadata padrão, JSON-LD Organization + WebSite, imagem de compartilhamento 1200×630 no padrão das artes do Instagram              |
| S-13  | Página interna `/design-system` (fora do Google e indisponível na produção antes do lançamento)                                    |
| S-14  | `components/CATALOGO.md` com variantes, acessibilidade e equivalente no app                                                        |
| Extra | **Tema claro** por preferência do sistema (D6), com cores semânticas e teste de contraste AA nos dois modos                        |

**O que a produção mostra:** continua a página "em construção" até o lançamento (S3). A Home completa aparece
no computador, no CI e nas prévias da Vercel. Isso é controlado por `showFullSite` em `lib/site/config.ts`.

**Dados de exemplo, sem nada inventado:** artigos e vídeos são os títulos reais das pautas, ainda não
publicados (vídeos marcados "Em produção", sem link); livros vêm da lista verificada; recursos do app são
os que existem na v1.0. A seção de depoimentos fica escondida até existir um depoimento real. O formulário da
newsletter aparece desabilitado com um aviso claro (a inscrição real é a S3).

## 2. Verificações

| Verificação                                          | Resultado                                                                             |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `npm run check` (tokens, lint, tipos, formato, unit) | ✅ 85 testes unitários                                                                |
| Playwright + axe (desktop e Pixel 7)                 | ✅ 27 testes; WCAG 2.2 AA sem violações na Home (escuro e claro), 404 e design system |
| Lighthouse (local, 3 execuções)                      | Acessibilidade, boas práticas e SEO **100**; LCP 1,0–1,4 s; CLS 0; JS 147 KB          |
| Lighthouse desempenho (local)                        | ⚠️ 0,75–0,85: máquina lenta no teste (índice 284–766; CI fica perto de 1.500)         |

O desempenho oficial é o do GitHub Actions, que roda assim que o repositório for criado. Se o CI também ficar
abaixo de 0,95, a primeira ação é medir o JavaScript do cabeçalho e do Next (147 KB, quase tudo do próprio
framework) antes de mexer no design.

## 3. Revisão crítica

1. **Defeito encontrado e corrigido:** no celular, o botão "Protocolo gratuito" aparecia por cima do botão de
   menu, porque `hidden` e `inline-flex` estavam na mesma tag. O teste E2E do menu pegou; a visibilidade agora
   fica num invólucro. Lição: classes de exibição nunca vão no `className` de um componente que já define
   `display`.
2. **Defeito encontrado e corrigido:** os links para páginas das próximas sprints (/blog, /biblioteca…)
   eram pré-carregados e davam 404 no console. Criei o `AppLink`, que só pré-carrega rotas listadas em
   `lib/site/routes.ts`, e uma regra de lint que proíbe usar `next/link` direto. **Cada sprint precisa
   acrescentar suas rotas nessa lista**, senão as páginas novas não são pré-carregadas.
3. **Defeito corrigido:** a arte de compartilhamento quebrava "permanece." com recuo. Agora o título é montado
   palavra por palavra.
4. **Links do menu levam a 404 nas prévias** (Blog, Biblioteca…), porque essas páginas nascem nas S2–S5. É
   esperado: a produção não mostra o menu até a S3, quando Blog, Comece e Sobre já existirão.
5. **Ano do rodapé fica fixado no build** (cache "max"). Como toda publicação gera um build novo, só ficaria
   errado se o site passasse um ano inteiro sem nenhuma publicação.
6. **Carga visual no tema claro:** a marca d'água do brasão no hero fica mais visível no claro do que no
   escuro. Está dentro do contraste decorativo, mas vale seu olhar.

## 4. Sugestões de refatoração (não aplicadas)

- Quando houver mais de ~5 páginas, gerar `LIVE_ROUTES` automaticamente a partir das rotas do Next, em vez
  da lista manual.
- `SiteHeader`/`SiteFooter` estão repetidos no layout `(site)` e no 404; um componente `SiteFrame` eliminaria
  a duplicação (pequena, deixei explícito por enquanto).
- Quando o Payload entrar (S2), `content/sample` passa a servir só aos testes e ao `/design-system`; nunca à
  produção.

## 5. O que fica com você

1. Abrir o site e dar o OK (ou pedir ajustes) — tema escuro e claro.
2. Pendente da S0: criar o repositório no GitHub, enviar o código (guia em `docs/S0-ENTREGA.md`) e me contar o
   resultado do CI; depois, importar na Vercel.
3. Aprovar a S2 (blog com Payload CMS), que precisa do banco Neon: você cria a conta e cola a chave na Vercel.
