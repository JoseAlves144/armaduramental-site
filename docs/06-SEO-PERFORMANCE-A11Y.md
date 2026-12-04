# 06 · SEO, Performance e Acessibilidade — critérios de aceite

> versão: v1 · status: PROPOSTA · 2026-12-04
> Toda entrega só é aprovada se passar nestes critérios (roadmap item 10). Eles rodam automaticamente no
> GitHub Actions a cada PR.

## 1. Metas

| Métrica                                                      | Meta                  | Como é medida                                         |
| ------------------------------------------------------------ | --------------------- | ----------------------------------------------------- |
| Lighthouse (Performance, Acessibilidade, Boas práticas, SEO) | ≥ 95 cada, celular    | Lighthouse CI em Home, artigo, livro, app, newsletter |
| LCP                                                          | < 2,0 s (4G simulado) | Lighthouse + Vercel Speed Insights (campo)            |
| CLS                                                          | < 0,05                | idem                                                  |
| INP                                                          | < 200 ms              | campo                                                 |
| JS enviado na Home                                           | ≤ 160 KB comprimido   | `resource-summary:script:size` no Lighthouse CI       |
| Erros axe                                                    | 0 críticos/sérios     | Playwright + axe                                      |

> **Revisão S0 (2026-12-04):** a meta original de 90 KB era irreal. Uma página sem nenhum componente
> interativo já envia ~139 KB: é o runtime do Next 16 + React 19, medido igual com e sem Cache Components.
> O orçamento passou a ser "base do framework + ~15%". Ele não mede peso absoluto: serve para barrar
> crescimento (cada biblioteca nova no cliente precisa caber nele). O `size-limit` saiu: o Lighthouse já mede
> o JS por página, que é o que importa.
>
> **Medição local × CI:** o Lighthouse simula celular dividindo a CPU por 4. Nesta máquina (índice de
> benchmark 660–920) o tempo de bloqueio variou de 325 a 610 ms entre execuções do mesmo build, e a nota
> variou de 0,85 a 0,93. A referência oficial é o Lighthouse CI no GitHub Actions + o PageSpeed Insights no
> domínio de produção.

## 2. SEO técnico (implementado na Sprint 1 e herdado por toda página nova)

- **URLs amigáveis** (doc 02) e **canonical** absoluto em toda página.
- **Metadata API** do Next: `title` no padrão `Título — Armadura Mental`, description 140–160 caracteres.
- **Open Graph / Twitter Cards**: imagem 1200×630 gerada automaticamente por `next/og` com o template da
  marca (fundo Night, título Sora, brasão), a mesma linguagem das artes do Instagram.
- **Schema.org (JSON-LD)**: `Organization` + `WebSite` com `SearchAction` (global), `Article`/`BlogPosting`
  (com autor, datas e imagem), `BreadcrumbList`, `FAQPage` (só quando o FAQ é visível na página), `Book` +
  `Review` (nota pessoal), `VideoObject` (duração, thumbnail, data), `SoftwareApplication` (app),
  `Person` (autor). Validado com o Rich Results Test antes de cada entrega.
- **sitemap.xml** dinâmico (com `lastmod`), sitemap de vídeo e de imagens; **robots.txt** bloqueando
  `/admin`, `/api`, `/membros`, `/buscar`.
- **RSS** do blog.
- **Páginas finas**: tags e categorias com pouco conteúdo ficam `noindex` (doc 02).
- **Links internos**: cada artigo liga a ≥ 2 artigos, 1 livro ou vídeo quando houver, e a sua categoria.
  Verificador de links quebrados em `scripts/check-links.ts` no CI.
- **Imagens**: `next/image` (AVIF/WebP, `sizes` corretos, lazy fora da primeira dobra, `priority` só na
  imagem LCP), `alt` obrigatório no CMS (o campo não salva vazio), nome de arquivo descritivo.
- **Vídeo**: página própria por vídeo com resumo/transcrição + `VideoObject`. Embed leve (o iframe do
  YouTube só carrega no clique).
- **Search Console** verificado no lançamento, com o sitemap enviado.

## 3. SEO editorial (checklist do artigo, no próprio admin)

Palavra-chave no título, na URL, no 1º parágrafo e em 1 H2 · resposta curta no início (bloco "Resposta
curta", candidata a trecho em destaque) · FAQ com 3–5 perguntas reais · referências apenas da lista
verificada · 1.200–2.000 palavras (padrão de `02_Blog/PAUTA.md`) · data de atualização visível.

## 4. Performance: como chegar lá

Pré-renderização estática · Server Components (pouco JS no cliente) · fontes self-hosted com `swap` e
subset latino · zero scripts de terceiros na carga inicial · ícones importados um a um · imagens do CMS
servidas pelo otimizador · `prefetch` só de links visíveis · animações em CSS (`transform`/`opacity`).

## 5. Acessibilidade (WCAG 2.2 AA)

HTML semântico e um único H1 · link "Pular para o conteúdo" · foco visível em tudo · navegação 100% por
teclado (menu, índice, acordeão, carrosséis com setas) · contraste ≥ 4,5:1 (paleta já validada) · rótulos
reais em formulários e erros anunciados (`aria-live`) · `lang="pt-BR"` · movimento reduzido respeitado ·
alvos de 44 px · capturas de tela do app com descrição.
