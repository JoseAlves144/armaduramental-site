# 02 · Mapa do Site e URLs

> versão: v1 · status: PROPOSTA · 2026-12-04
> URLs em português, minúsculas, sem acento, sem datas (artigos não envelhecem na URL).

## 1. Árvore

```
/                                   Home
├── /comece                         Página da bio do Instagram (substitui o Linktree)
├── /sobre                          Filosofia, manifesto, quem está por trás
├── /blog                           Todos os artigos (paginação /blog/pagina/2)
│   ├── /blog/[categoria]           Disciplina, Hábitos, Produtividade, Saúde…
│   └── /blog/[categoria]/[slug]    Artigo
├── /tags/[tag]                     Agrupamento transversal (noindex até ter ≥ 3 artigos)
├── /biblioteca                     Livros recomendados (filtro por tema)
│   └── /biblioteca/[slug]          Livro
├── /videos                         Recentes + playlists
│   ├── /videos/playlist/[slug]
│   └── /videos/[slug]              Vídeo com transcrição/resumo (SEO de vídeo)
├── /aplicativo                     Apresentação do app, roadmap, FAQ, download
├── /ferramentas                    Ferramentas gratuitas (ex.: calculadora de 66 dias, planilha de hábitos)
│   └── /ferramentas/[slug]
├── /newsletter                     Inscrição + edições anteriores
│   ├── /newsletter/confirmar       Double opt-in
│   └── /newsletter/[edicao]        Arquivo público de edições (SEO)
├── /materiais/[slug]               Iscas digitais (ex.: /materiais/protocolo-30-dias)
├── /comunidade                     Desafios, regras, como participar
├── /premium                        Página de venda da área de membros (estrutura)
├── /membros                        Área logada (futura): cursos, downloads, painel
├── /loja                           Produtos digitais (estrutura)
│   └── /loja/[slug]
├── /buscar                         Busca do site
├── /contato
└── Legais: /politica-de-privacidade · /termos-de-uso · /lgpd (direitos do titular)

Técnicos: /sitemap.xml · /robots.txt · /rss.xml (blog) · /admin (noindex)
```

## 2. Navegação

**Cabeçalho (máximo 5 itens + 1 ação):** Blog · Biblioteca · Vídeos · Aplicativo · Sobre · `[Protocolo
gratuito]` (botão dourado). Busca por ícone. Em celular, menu em tela cheia.

**Rodapé completo (4 colunas):**

| Conteúdo                                          | Ecossistema                                       | Marca                              | Legal                     |
| ------------------------------------------------- | ------------------------------------------------- | ---------------------------------- | ------------------------- |
| Blog, Categorias, Biblioteca, Vídeos, Ferramentas | Aplicativo, Newsletter, Comunidade, Premium, Loja | Sobre, Contato, Instagram, YouTube | Privacidade, Termos, LGPD |

Rodapé também tem: inscrição curta da newsletter, assinatura "Forje sua armadura. Um dia de cada vez." e o
brasão.

**Breadcrumb** em tudo abaixo do 1º nível (ex.: Início › Blog › Hábitos › Quanto tempo leva…), também em
JSON-LD `BreadcrumbList`.

## 3. Página `/comece` (prioridade de lançamento)

É o destino do link da bio, hoje Linktree → Google Forms → PDF. Ordem = funil definido em
`ArmaduraMental-Marca/00_Brand/03-PERFIL-INSTAGRAM.md`:

1. Protocolo de 30 dias gratuito (captura de e-mail no próprio site, entrega do PDF por e-mail)
2. Artigo da semana
3. Começar por aqui (3 artigos fundamentais)
4. Aplicativo (lista de espera; só aparece quando houver beta, regra de `04_App/PONTE-CONTEUDO-APP.md`)
5. YouTube e newsletter

Benefício: os cliques da bio passam a ser medidos e o e-mail fica no banco da marca, não num formulário do
Google.

## 4. Categorias iniciais

Do briefing: Disciplina, Hábitos, Produtividade, Saúde, Carreira, Tecnologia, IA, Psicologia, Leitura,
Finanças, Gamificação, Estudos.

**Proposta de lançamento:** publicar só categorias com conteúdo. Categoria vazia é página fina (ruim para
SEO e para a primeira impressão). As 12 ficam cadastradas; a página de uma categoria existe a partir do 1º
artigo e entra no Google a partir do 2º (revisado na S1: antes ela só existia com ≥ 2, o que criaria links
quebrados nas fichas de categoria). Cada categoria liga a um **atributo do app** (mesma etiqueta dos carrosséis):

| Categoria                           | Atributo / etiqueta          |
| ----------------------------------- | ---------------------------- |
| Disciplina, Hábitos                 | Disciplina                   |
| Produtividade, Estudos              | Foco / Agilidade             |
| Saúde                               | Força · Defesa · Resistência |
| Carreira, Finanças                  | Carisma                      |
| Tecnologia, IA, Leitura, Psicologia | Inteligência                 |
| Gamificação                         | Espírito                     |

## 5. Redirecionamentos e futuro

- Mudança de slug cria redirecionamento 301 automático (coleção `redirects` do Payload).
- Idioma: só pt-BR. A estrutura `app/[locale]` **não** será criada agora; se um dia houver inglês, entra
  com i18n do Next.js e `hreflang` (custo de migração pequeno, porque as URLs são geradas por função).
