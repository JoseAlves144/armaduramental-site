# 01 · Arquitetura e Stack

> versão: v1 · status: PROPOSTA · 2026-12-04

## 1. Princípios

1. **Estático primeiro.** Toda página pública é pré-renderizada (SSG) e revalidada sob demanda quando o
   conteúdo muda. O servidor só trabalha quando precisa: formulários, área premium, checkout, admin.
   É assim que se chega a Lighthouse ≥ 95 e < 2 s sem esforço heroico.
2. **Conteúdo atrás de uma porta.** A interface nunca conversa direto com o CMS. Cada feature define um
   _repositório_ (interface TypeScript) e o CMS é só um adaptador. Trocar de CMS, ou ler de arquivos durante
   o desenvolvimento, não muda nenhum componente.
3. **Módulos por feature, não por tipo de arquivo.** `features/blog`, `features/books`, `features/premium`…
   Um módulo novo (ex.: cursos, comunidade) entra como uma pasta nova + rotas novas, sem mexer nos outros.
   Isso atende ao requisito "adicionar módulos sem reconstrução".
4. **Uma identidade, três produtos.** Os tokens de design do site são os mesmos do app Android
   (`ArmaduraMental/core/designsystem/theme/Color.kt`) e das artes do Instagram. Um arquivo de tokens é a
   fonte; CSS e (no futuro) o Kotlin são gerados a partir dele.
5. **Preparar não é implementar.** Premium, loja, comentários, avaliações e IA têm modelo de dados, rotas e
   interfaces definidos agora, mas ficam desligados por _feature flag_ até a sprint deles.

## 2. Stack proposta

| Camada           | Escolha                                                                       | Por quê                                                                             |
| ---------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Framework        | **Next.js (App Router) + React Server Components**                            | Pedido no briefing; SSG/ISR nativos, `next/image`, `next/og`, metadata API para SEO |
| Linguagem        | **TypeScript** em modo `strict`                                               | Tipos compartilhados entre CMS, domínio e UI                                        |
| Estilo           | **Tailwind CSS** com tokens em variáveis CSS                                  | Tokens do design system viram classes; sem CSS morto no build                       |
| Conteúdo e admin | **Payload CMS** (embutido no próprio app Next.js)                             | Ver comparação na seção 3                                                           |
| Banco            | **PostgreSQL** gerenciado (Neon ou Supabase)                                  | Exigido pelo Payload; o mesmo banco serve leads, membros e pedidos no futuro        |
| Mídia            | Armazenamento de objetos (Vercel Blob ou Cloudflare R2) via plugin do Payload | Imagens fora do repositório; o CDN serve AVIF/WebP                                  |
| Newsletter       | Banco próprio + provedor de e-mail atrás de uma porta `NewsletterProvider`    | A lista é um ativo da marca: nunca fica presa ao fornecedor (decisão D4)            |
| Busca            | Fase 1: busca textual do Postgres · Fase IA: `pgvector`                       | Sem serviço extra pago no começo                                                    |
| Analytics        | Vercel Web Analytics (sem cookies) + Google Search Console                    | Respeita a LGPD sem banner de cookies para analytics; Search Console mede o SEO     |
| Deploy           | **Vercel** + **GitHub** (PR → preview automático)                             | Pedido no briefing                                                                  |
| Testes           | Vitest (unidade) · Playwright + axe (fluxos e acessibilidade) · Lighthouse CI | Qualidade validada em toda entrega (roadmap item 10)                                |

As versões exatas serão fixadas no Sprint 0, sempre na última estável no dia (o `package-lock` congela).

### Mudanças em relação ao briefing, com justificativa

| Briefing         | Proposta                                                                                                            | Justificativa técnica                                                                                                                                                                                                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MDX para artigos | **Editor rico do Payload (Lexical) com blocos personalizados**; MDX fica para páginas fixas (Sobre, Política, LGPD) | MDX é arquivo de código: editar exige Git ou editor de texto, o que contradiz "administrar conteúdo sem editar código". Os blocos do Lexical fazem o mesmo que componentes MDX (Referência científica, Destaque, CTA do app, Embed do YouTube/Instagram, Livro) com interface visual. |
| Prisma ORM       | **Sem Prisma por enquanto**: o Payload já gera schema, migrações e tipos                                            | Dois ORMs no mesmo banco geram duas fontes de migração e conflito de schema. Se surgir um serviço fora do Payload (ex.: API do app Android), ele usa Prisma num schema próprio (`app`).                                                                                               |

## 3. Avaliação de CMS

Critérios do briefing: escalabilidade, facilidade de uso, integração.

| Critério                   | **Payload**                                                                | Sanity                                             | Strapi                                                 |
| -------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------ |
| Onde roda                  | Dentro do próprio app Next.js (mesmo deploy na Vercel)                     | SaaS hospedado pela Sanity                         | Servidor Node separado (precisa de hospedagem própria) |
| Integração com Next.js     | Nativa; consulta local sem HTTP, tipos gerados                             | Boa (GROQ + SDK)                                   | Via API REST/GraphQL                                   |
| Dados                      | No seu Postgres                                                            | Na nuvem da Sanity                                 | No seu banco                                           |
| Autenticação de usuários   | **Incluída** (serve de base para a Área Premium)                           | Não é o foco                                       | Incluída                                               |
| Custo inicial              | Banco + mídia (planos gratuitos dos provedores; conferir limites vigentes) | Plano gratuito com limites de usuários/requisições | Hospedagem do servidor                                 |
| Facilidade para o fundador | Admin em `/admin`, campos em português configuráveis                       | Studio muito bom                                   | Admin bom                                              |
| Licença                    | Código aberto (MIT)                                                        | Proprietário                                       | Código aberto                                          |
| Risco                      | Precisa de banco desde o dia 1                                             | Dependência do fornecedor                          | Mais infraestrutura para manter                        |

**Recomendação: Payload.** É o único que roda no mesmo deploy, guarda os dados no seu banco e já traz
autenticação e controle de acesso (necessários para Premium, Loja e Comunidade). Um só projeto, um só deploy,
uma só fonte de tipos.

Alternativa mais barata, considerada e não recomendada como solução final: **Keystatic** (CMS baseado em
arquivos MDX no GitHub, sem banco). Serve bem para um blog, mas teria de ser trocado quando chegarem
membros, pedidos e avaliações.

## 4. Camadas (Clean Architecture aplicada ao front-end)

```
app/ (rotas)        → só monta a página: busca dados via casos de uso e entrega a componentes
features/<x>/ui     → componentes da feature (Server Components por padrão)
features/<x>/application → casos de uso: getArticle, listRelated, subscribeToNewsletter
features/<x>/domain → tipos e regras puras (tempo de leitura, índice, relacionamentos) — sem framework
services/           → adaptadores: payload, newsletter-provider, youtube, analytics
lib/                → utilitários transversais: seo, datas, slug, flags, json-ld
components/         → design system (botões, cards, inputs…) sem conhecimento de domínio
```

Regra de dependência: `app → features/ui → application → domain`; `services` implementa interfaces
declaradas em `domain`. O domínio não importa Next.js nem Payload, então é testável com Vitest puro, como o
`core:engine` do app.

**Raiz de composição (revisão S1):** `app/` é o único lugar que importa `services/` (via `services/index.ts`)
e entrega os repositórios aos casos de uso das features. Assim, trocar os dados de exemplo da S1 pelo
Payload na S2 muda um arquivo, sem tocar em features nem componentes. `content/sample/` guarda os dados de
exemplo e só é lido por `services/sample/`. Links internos usam `components/ui/AppLink` (o lint bloqueia
`next/link` direto), que pré-carrega apenas rotas listadas em `lib/site/routes.ts`.

## 5. Estrutura de pastas

```
armadura-mental/
├── app/
│   ├── (site)/                 # páginas públicas (layout com header/footer)
│   │   ├── page.tsx            # Home
│   │   ├── blog/ [categoria]/ [slug]/
│   │   ├── biblioteca/ videos/ aplicativo/ newsletter/ loja/ ferramentas/ sobre/ contato/
│   │   └── (legal)/ politica-de-privacidade/ termos/ lgpd/
│   ├── (premium)/membros/      # protegido por middleware (desligado até a Sprint 7)
│   ├── (payload)/admin/        # painel do CMS
│   ├── api/                    # newsletter, contato, revalidate, webhooks
│   ├── sitemap.ts robots.ts manifest.ts opengraph-image.tsx
├── components/                 # design system: ui/, layout/, icons/, motion/
├── features/
│   ├── blog/ books/ videos/ app-showcase/ newsletter/ premium/ shop/ search/ community/
│   │   └── (cada uma) domain/ application/ ui/ index.ts
├── services/                   # payload/, newsletter/, youtube/, analytics/
├── cms/                        # coleções e globais do Payload (schema do conteúdo)
├── content/                    # MDX das páginas fixas + seed de desenvolvimento
├── hooks/ lib/ types/ styles/ (tokens.css, globals.css)
├── public/                     # brasão, favicons, fontes self-hosted
├── tests/ unit/ e2e/ a11y/
├── scripts/                    # gerar tokens, seed, checar links
└── docs/
```

## 6. Renderização e cache

| Página                                         | Estratégia                                                                          |
| ---------------------------------------------- | ----------------------------------------------------------------------------------- |
| Home, artigos, categorias, livros, vídeos, app | SSG + revalidação sob demanda (hook `afterChange` do Payload chama `revalidateTag`) |
| Lista de vídeos                                | ISR de 6 h (YouTube Data API, cota gratuita)                                        |
| Newsletter, contato                            | Server Actions com validação (Zod) + proteção anti-spam (honeypot + limite de taxa) |
| Premium, conta, checkout                       | Dinâmico, autenticado (fases futuras)                                               |
| `/admin`                                       | Dinâmico, `noindex`                                                                 |

## 7. Segurança e LGPD (base)

- Consentimento explícito e registrado (data, origem, texto aceito) em todo formulário de e-mail.
- Dupla confirmação (double opt-in) na newsletter.
- Página de direitos do titular com pedido de exclusão/exportação (`/lgpd`).
- Cabeçalhos de segurança (CSP, HSTS, `X-Content-Type-Options`), segredos só em variáveis da Vercel.
- Sem rastreadores de terceiros por padrão. Pixel de anúncio só se um dia houver tráfego pago, e com
  consentimento.

## 8. Ambientes

`local` (Postgres 17 embutido via `npm run db`, sem Docker; porta 54329) → `preview` (cada PR) → `produção`. O banco de preview é uma
_branch_ do Neon, para testar migrações sem tocar nos dados reais.

## 9. Como ficou na S2 (implementado)

- **Dois layouts raiz:** `app/(site)` (site, via `app/_shared/SiteDocument.tsx`) e `app/(payload)` (painel). A 404
  global fica em `app/global-not-found.tsx` (`experimental.globalNotFound`).
- **Banco:** Payload + `@payloadcms/db-postgres` com migrações versionadas (`migrations/`, `push: false`). Em produção
  as migrações rodam na inicialização (`prodMigrations`). Imagens: disco local ou Vercel Blob quando houver token.
- **Cache:** `services/payload/blog.ts` usa `'use cache'` + `cacheTag("articles")` + `cacheLife("max")`. Ao salvar
  no painel, o hook chama `revalidateTag("articles", "max")` e blog, Home, sitemap e RSS se refazem.
- **Rotas dinâmicas:** com Cache Components, `generateStaticParams` precisa devolver ao menos um item; com o banco
  vazio usamos o parâmetro reserva `_` (vira 404). Por isso `_`, `pagina` e `previa` são slugs proibidos no painel.
- **Prévia de rascunho:** `/previa/artigos/[id]`, dinâmica, confere o login do painel pelos cookies; fora dele, 404.
- **Redirecionamentos:** coleção no painel, consultada antes da 404 do blog (vale na hora, sem novo deploy).
