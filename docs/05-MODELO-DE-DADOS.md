# 05 · Modelo de Conteúdo e Banco de Dados

> versão: v1 · status: PROPOSTA · 2026-12-04
> Coleções do Payload (viram tabelas no PostgreSQL). Campos marcados com **(futuro)** existem no schema,
> mas ficam ocultos no admin até a sprint deles. Assim evitamos migrações destrutivas depois.

## 1. Diagrama de relacionamentos

```
            ┌──────────┐      ┌──────────┐
            │ Category │◄─────│   Tag    │ (tags são transversais, N:N com artigo)
            └────┬─────┘      └──────────┘
                 │1:N
┌────────┐ N:1 ┌─▼───────┐ N:N ┌────────┐ N:N ┌─────────┐
│ Author │◄────│ Article │────►│  Book  │◄───►│  Video  │
└────────┘     └─┬──┬────┘     └───┬────┘     └────┬────┘
                 │  │ N:N          │ N:N           │ N:N
                 │  └──────────────┴──────►┌───────▼───────┐
                 │                         │  AppFeature   │ (recursos do app)
                 │ N:N                     └───────────────┘
                 ▼
          ┌─────────────┐    ┌───────────┐    ┌───────────────┐
          │ LeadMagnet  │───►│Subscriber │───►│ ConsentRecord │
          └─────────────┘    └───────────┘    └───────────────┘

Futuro: Member ─┬─ Membership ── Product ── Order
                ├─ CourseProgress ── Course ── Lesson
                ├─ Comment (Article) · Review (Book)
                └─ SavedItem / ReadingHistory (base para recomendação por IA)
```

## 2. Coleções de conteúdo

**Article**
`title, slug (único), excerpt, cover (Media + alt obrigatório), author → Author, publishedAt, updatedAt,
status (rascunho | revisão | agendado | publicado), category → Category, tags → Tag[], body (Lexical com
blocos), readingTime (calculado no salvamento), toc (gerado dos H2/H3), faq [{pergunta, resposta}],
references [{referênciaId}] (só IDs da lista verificada), relatedArticles (manual; se vazio, automático por
categoria + tags), relatedBooks → Book[], relatedVideos → Video[], appFeatures → AppFeature[],
sourceInstagramUrl, seo {title, description, ogImage, canonical, noindex}, commentsEnabled (futuro),
premium (bool, futuro), embedding (vector, futuro)`

**Category**: `name, slug, description, attributeTag (enum dos 8 atributos), icon, seo, order`
**Tag**: `name, slug`
**Author**: `name, slug, bio, avatar, socials, role` (E-E-A-T: página de autor com JSON-LD `Person`)

**Book**
`title, slug, author, year, brEdition {editora, ano}, cover, summary, keyLessons [texto], audience,
personalRating (1–5), personalNote, caveats (críticas/limitações), categories, relatedArticles,
relatedVideos, appFeatures, affiliateUrl (+ aviso de afiliado), userReviewsEnabled (futuro), seo`

**Video**
`youtubeId, title, slug, description, thumbnail (cache local), duration (ISO 8601), publishedAt,
playlist → Playlist, category, transcript/summary (SEO de vídeo), relatedArticles, relatedBooks,
appFeatures`. Sincronização: job agendado lê a YouTube Data API e cria/atualiza registros; o texto editorial
é preenchido no admin.

**Playlist**: `youtubePlaylistId, title, slug, description, order`

**AppFeature**
`name, slug, attribute, description, screenshot, status (lançado | em construção | planejado),
roadmapQuarter`. Alimenta a página do app, o roadmap e os blocos "No app" dentro de artigos e livros.

**Page** (páginas livres com blocos: Sobre, Comece, Comunidade, Premium): `title, slug, layout [blocos], seo`
**LeadMagnet**: `title, slug, file (PDF), description, emailSequenceId, active`
**Testimonial**: `name, role, text, consentGiven, source, publishedAt` (seção da Home só aparece com ≥ 1)
**Redirect**: `from, to, type (301/302)`

## 3. Globais (configuração única)

`SiteSettings` (nome, tagline, redes, link da bio), `Navigation` (cabeçalho e rodapé), `FeatureFlags`
(premium, loja, comentários, avaliações, busca IA), `HomeLayout` (ordem e visibilidade das seções da Home).

## 4. Dados de pessoas (LGPD)

**Subscriber**
`email (único, minúsculo), name (opcional), status (pendente | confirmado | descadastrado),
source (comece, artigo:slug, rodapé, lead-magnet:slug), tags/interesses, confirmToken (hash, expira),
confirmedAt, unsubscribedAt, providerId (id no provedor de e-mail)`

**ConsentRecord** (imutável, só inserção, como o ledger do app)
`subscriber, purpose (newsletter | material), consentText (versão exata do texto aceito), ip (hash),
userAgent (resumido), createdAt`

**ContactMessage**: `name, email, subject, message, createdAt, handled`

Retenção: descadastrado → e-mail é anonimizado em 30 dias, mantendo só o registro de consentimento exigido
para prova. Exclusão a pedido pelo `/lgpd`.

## 5. Futuro (schema reservado, sem telas)

| Coleção                          | Campos-chave                                                                               | Sprint  |
| -------------------------------- | ------------------------------------------------------------------------------------------ | ------- |
| Member (auth do Payload)         | email, nome, plano, criadoEm                                                               | S7      |
| Product                          | tipo (ebook, template, curso, mentoria, assinatura, livro), preço, arquivo/entrega, status | S8      |
| Order                            | membro, itens, total, status, gatewayId (Mercado Pago / Stripe, decidir na S8)             | S8      |
| Course / Lesson / CourseProgress | módulos, vídeo, material, progresso                                                        | S9+     |
| Comment                          | artigo, membro, texto, status de moderação                                                 | S7      |
| Review                           | livro, membro, nota, texto                                                                 | S7      |
| ReadingHistory / SavedItem       | membro, item, data                                                                         | Fase IA |

## 6. Integração futura com o app Android

O app hoje é offline e criptografado no aparelho (SQLCipher). **Nada do app vai para o site sem decisão
explícita sua.** Ponto de integração planejado: uma API `/api/app/v1` (conteúdo do dia, artigo sugerido por
atributo, deep links `armaduramental://`), só leitura, sem dados pessoais. A área privada do app
(Amor) nunca sincroniza.
