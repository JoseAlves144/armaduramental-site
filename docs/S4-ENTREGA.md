# S4 — Biblioteca (1ª parte da S4) · Entrega

Data: 07/12/2026 · Itens S-31, S-32 e S-35 (parcial) do backlog (docs/07). Vídeos (S-33/S-34) ficam para a 2ª parte.

Decisões do autor (07/12/2026): o canal `@armaduramental.oficial` ainda não tem vídeos, então a S4 entrega a
Biblioteca agora e os Vídeos quando houver 3 ou mais vídeos. Os 6 livros da estante ficam. Sem link de compra.
A nota pessoal em estrelas aparece, preenchida pelo autor.

## 1. O que foi entregue

| Item | Entrega                                                                                                                                                                                                                                                                                                            |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| S-31 | Coleção **Livros** no painel (rascunho, salvamento automático, histórico). Campos: título, autor, ano, editora no Brasil, tema, para quem é, resumo, ensinamentos (3 a 7), cuidados e críticas, nota 1–5 e comentário (aba "Sua opinião"), atributo, destaque na Home, ordem, capa opcional e SEO. Botão "Prévia". |
| S-31 | Página `/biblioteca/[slug]`: ficha, "Nossa nota" com estrelas (só com nota), resumo, ensinamentos, críticas, bloco "No app", artigos que citam o livro e inscrição na newsletter (origem `livro:slug`). JSON-LD `Book`, com `Review` só quando há nota visível.                                                    |
| S-32 | Página `/biblioteca` agrupada pelos atributos do app, com atalhos por tema no topo (âncoras, sem JavaScript, página estática).                                                                                                                                                                                     |
| S-35 | Artigo ganhou o campo **Livros citados**: a seção aparece no fim do artigo, e a página do livro lista os artigos que o citam. Vídeos entram nas ligações na 2ª parte.                                                                                                                                              |
| —    | Estante da Home passou a vir do painel (saíram os dados de exemplo). Seção "Vídeos" da Home some do site público até o canal ter vídeos; nas prévias, os exemplos continuam para revisar o desenho.                                                                                                                |
| —    | Conteúdo inicial: 6 livros escritos a partir da lista de referências verificadas da marca, com críticas apoiadas em estudos da lista (Lally 2010, Gollwitzer & Sheeran 2006, Hagger 2016, Mark 2008) e em Credé 2017. Entram em produção como **rascunho** (migração `20261207_110000_livros_iniciais`).           |

## 2. Como a Biblioteca entra no ar (dois passos)

1. Este deploy cria a coleção e os 6 rascunhos. No site público nada muda: menu, rodapé, estante e sitemap só
   mostram a Biblioteca quando `/biblioteca` estiver em `LIVE_ROUTES` (lib/site/routes.ts).
2. O autor revisa cada livro (botão "Prévia"), dá a nota e publica. Depois eu incluo `/biblioteca` em
   `LIVE_ROUTES`: menu, rodapé, links da estante e sitemap passam a mostrar a Biblioteca no mesmo deploy.

## 3. Verificações

- 224 testes unitários e 104 de navegador (computador e celular) passando; lint, tipos e formatação OK.
- axe (WCAG 2.2 AA): zero violações em `/biblioteca` e na página do livro.
- Livro inexistente: página de erro da marca, fora do Google. Prévia de livro: 404 para quem não está logado.
- Lighthouse CI: `/biblioteca` e `/biblioteca/habitos-atomicos` entraram na lista de páginas medidas.

## 4. Revisão crítica

- **Sem filtro "de verdade"**: o filtro por tema são âncoras. Com 6 livros é o melhor custo-benefício (zero JS).
  Com 30+ livros, vale páginas por atributo.
- **Nota pessoal é opinião do autor**: o seed nunca preenche. Sem nota, sem estrelas e sem `Review` no JSON-LD
  (o Google só aceita avaliação visível na página).
- **Capas**: capa oficial da editora (divulgação, uso em resenha/crítica, art. 46, III da Lei 9.610/98) com crédito; vazio = capa tipográfica.
- **Seed em produção não sobrescreve**: depois de criado, o livro é do autor. Só o `seed:publicado`
  (computador e CI) grava por cima.
- **Rascunho antigo não aparece em artigos**: um artigo que cita um livro em rascunho simplesmente não mostra
  esse livro (o público não pode lê-lo).

## 4. Lançamento (2026-12-09)

- Os 6 livros foram revisados, receberam nota e capa e foram publicados pelo autor. `/biblioteca` entrou em `LIVE_ROUTES`.
- Blob na Vercel: conexões novas usam OIDC por padrão (só `BLOB_STORE_ID`). O plugin do Payload 3.94 exige
  `BLOB_READ_WRITE_TOKEN`: conecte a loja com "Add a read-write token env var" marcado. Sem ele, o log mostra
  "without storage adapters: media" e o envio falha com `mkdir .data`.
