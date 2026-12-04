# Armadura Mental — Plataforma Oficial (site)

> Briefing: `../prompt1.txt` · Início: 2026-12-04 · Fase atual: **S1 — Design system + casca concluída** (aguarda revisão)

Centro do ecossistema Armadura Mental: blog, biblioteca, vídeos, app, newsletter, área premium e loja.
Na produção, o site mostra só uma página "em construção", fora do Google até o lançamento na S3. No
computador e nas prévias aparece a Home completa (dados de exemplo) e o catálogo em `/design-system`.

## Rodar no computador

Requisitos: Node.js ≥ 24.15 e npm.

```bash
npm install
npm run db                 # banco Postgres local (deixe este terminal aberto; sem Docker)
npx payload migrate        # cria as tabelas (só na primeira vez ou quando houver migração nova)
npm run seed:publicado     # categorias, tags e os 3 artigos iniciais, publicados
npm run dev                # http://localhost:3000 · painel em http://localhost:3000/admin
```

No primeiro acesso ao `/admin`, o próprio painel pede para criar o usuário administrador. O seed nunca cria
contas.

| Comando            | O que faz                                                                                  |
| ------------------ | ------------------------------------------------------------------------------------------ |
| `npm run build`    | Gera os tokens e o build de produção                                                       |
| `npm run check`    | Tudo que o CI confere: tokens, lint (inclui regras de arquitetura), tipos, formato, testes |
| `npm run test`     | Testes unitários (Vitest)                                                                  |
| `npm run test:e2e` | Playwright + axe contra o build de produção (local usa o Microsoft Edge instalado)         |
| `npm run lhci`     | Lighthouse CI (no Windows: `CHROME_PATH` apontando para o `msedge.exe`)                    |
| `npm run db`       | Postgres 17 local embutido (dados em `.data/`, fora do git)                                |
| `npm run seed`     | Grava categorias, tags e artigos iniciais como rascunho (`seed:publicado` publica)         |
| `npm run tokens`   | Regenera `styles/tokens.css` a partir de `styles/tokens.json`                              |

## Onde está cada coisa

| Pasta                | Conteúdo                                                                                 |
| -------------------- | ---------------------------------------------------------------------------------------- |
| `app/`               | Rotas (Next.js App Router)                                                               |
| `components/`        | Design system "Forja" (sem lógica de domínio) · catálogo em `components/CATALOGO.md`     |
| `features/<x>/`      | Módulos: blog, books, videos, app-showcase, newsletter, premium, shop, search, community |
| `services/`          | Adaptadores: Payload (blog) e dados de exemplo (livros, vídeos, app). Só `app/` importa  |
| `content/sample/`    | Dados de exemplo da S1 (títulos reais das pautas, nada inventado)                        |
| `cms/`               | Schema do Payload: coleções, blocos do editor, acesso, hooks de revalidação              |
| `content/articles/`  | Artigos iniciais (pauta de dezembro) gravados pelo seed · `migrations/`: banco           |
| `lib/`               | Utilitários puros: tokens, SEO, segurança, configuração                                  |
| `styles/tokens.json` | **Fonte única** de cores, raios, fontes e movimento (mesmas do app Android)              |
| `tests/`             | e2e (Playwright) e unitários transversais                                                |
| `docs/`              | Planejamento (00–08) e entregas por sprint (`S0-*.md`)                                   |

As regras de dependência entre camadas estão em `eslint.config.mjs`. Um import na direção errada quebra o
lint e o CI.

## Documentos

| #   | Arquivo                            | Assunto                                                    |
| --- | ---------------------------------- | ---------------------------------------------------------- |
| 00  | `docs/00-DECISOES-PARA-APROVAR.md` | Decisões D1–D9 (**aprovadas em 2026-12-04**)               |
| 01  | `docs/01-ARQUITETURA.md`           | Arquitetura, stack, CMS                                    |
| 02  | `docs/02-MAPA-DO-SITE.md`          | Mapa do site e URLs                                        |
| 03  | `docs/03-WIREFRAMES.md`            | Wireframes                                                 |
| 04  | `docs/04-DESIGN-SYSTEM.md`         | Design system                                              |
| 05  | `docs/05-MODELO-DE-DADOS.md`       | Conteúdo e banco                                           |
| 06  | `docs/06-SEO-PERFORMANCE-A11Y.md`  | Critérios de aceite                                        |
| 07  | `docs/07-BACKLOG-E-SPRINTS.md`     | Backlog e sprints                                          |
| 08  | `docs/08-IA-FUTURO.md`             | IA planejada                                               |
| S0  | `docs/S0-ENTREGA.md`               | O que foi feito na S0, revisão crítica, guia GitHub/Vercel |
| S1  | `docs/S1-ENTREGA.md`               | Design system, Home, SEO base, revisão crítica             |
| —   | `docs/preview/design-system.html`  | Prévia visual aprovada                                     |

## Fluxo de trabalho

**Explicar → propor → aguardar aprovação → implementar → revisão crítica → sugestões de refatoração.**
Nenhuma sprint começa sem OK explícito.
