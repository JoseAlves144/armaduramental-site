# S2 — Payload CMS + Blog · Entrega

Data: 04/12/2026 · Itens S-15 a S-23 do backlog (docs/07).

## 1. O que foi entregue

| Item | Entrega                                                                                                                                                                                                                                                   |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S-15 | Payload 3.94.2 dentro do Next (painel em `/admin`, em português). Postgres com migrações versionadas. Local: Postgres 17 embutido (`npm run db`, sem Docker). Imagens no disco local ou no Vercel Blob quando houver token.                               |
| S-16 | Coleções: Artigos (rascunho + autosave + histórico de 30 versões), Categorias (com atributo do app), Tags, Autores, Mídia (alt obrigatório; versões card/capa/OG em WebP), Redirecionamentos, Usuários (bloqueio após 5 tentativas, sessão de 8 h).       |
| S-17 | Blocos do editor: Resposta curta, Referência científica (só fontes da lista verificada, impossível citar outra), Missão de hoje (1–5 passos), Chamada do app (máx. 1 por artigo), Embed Instagram/YouTube (link, sem script de terceiros).                |
| S-18 | Página do artigo: trilha, categoria + atributo, autor, data, tempo de leitura (200 palavras/min), capa, sumário (fixo no computador, recolhido no celular), barra de leitura em CSS puro (zero JS), FAQ, fontes com DOI, compartilhar, autor, newsletter. |
| S-19 | Relacionados: até 3 escolhidos à mão no painel; o resto completa por pontuação (mesma categoria + tags em comum, mais recentes primeiro).                                                                                                                 |
| S-20 | `/blog`, `/blog/[categoria]`, paginação `/pagina/N` (9 por página; `/pagina/1` redireciona), `/tags/[tag]`, trilha em todas.                                                                                                                              |
| S-21 | JSON-LD BlogPosting + FAQPage + BreadcrumbList; imagem de compartilhamento por artigo; sitemap com datas; RSS `/rss.xml`; ao publicar, o painel avisa o site e as páginas se refazem sozinhas (`revalidateTag`).                                          |
| S-22 | Prévia de rascunho: botão "Prévia" no painel abre `/previa/artigos/[id]`, só para quem está logado; fora dele, 404. Fora do Google.                                                                                                                       |
| S-23 | Os 3 artigos da pauta (07/12 hábitos/66 dias, 14/12 força de vontade, 21/12 resoluções) escritos como conteúdo inicial e gravados pelo `npm run seed:publicado`. Cada número foi conferido na fonte original (DOI).                                       |

Extras:

- Redirecionamentos do painel valem na hora (consultados antes da 404 do blog).
- `_`, `pagina` e `previa` são endereços proibidos no painel, porque o site os usa.
- Categoria com 1 artigo e tag com menos de 3 ficam fora do Google (noindex), para evitar páginas rasas.
- Testes editoriais nos artigos iniciais: limites de título/descrição, resposta curta no topo, só referências
  verificadas, FAQ com 3–5 perguntas, sem clichês da lista proibida, sem exclamação.

## 2. Verificações

- 125 testes unitários e 49 testes de navegador (computador e celular) passando. Lint (regras de camadas),
  tipos e formatação OK.
- Acessibilidade WCAG 2.2 AA (axe): zero violações em `/blog` e na página do artigo.
- Painel: tela de criação do primeiro usuário em português, sem erros de CSP no console.
- `/api/users` responde 403 sem login. A API pública de artigos só libera publicados (regra de acesso
  `publishedOrTeam`); como os 3 artigos estão publicados, o caso "rascunho escondido" ainda não foi exercitado.
- Lighthouse local (build não indexável, por isso SEO 0,66): acessibilidade e boas práticas = 100, LCP 0,9–1,2 s,
  CLS 0, JS 156 KB (orçamento 160 KB). Desempenho 0,74–0,95: o tempo de bloqueio (TBT) varia muito nesta
  máquina, como na S1. A medição oficial é a do CI.

## 3. Revisão crítica

1. **Primeiro acesso a endereço inexistente responde 200 + noindex.** Com Cache Components, um endereço que não
   foi gerado no build é renderizado sob demanda em streaming; quando vira 404, o status já foi enviado. A partir
   do segundo acesso é 404 de verdade. O Google respeita o noindex, então não há risco de indexar a página vazia,
   mas fica registrado. A prévia de rascunho tem o mesmo comportamento sempre (lê cookies).
2. **TBT alto no artigo localmente (0,9–1,5 s com CPU 4× mais lenta).** O JavaScript é o mesmo da Home (156 KB).
   A maior parte é "estilo e layout". Se o CI também reprovar, investigar primeiro a capa SVG grande e o
   cabeçalho com `backdrop-blur`.
3. **A prévia logada não foi testada de ponta a ponta,** porque isso exigiria criar um usuário, e o projeto não
   cria contas. A lógica (conferir login → buscar rascunho) é curta; vale testar manualmente depois de criar o
   seu usuário.
4. **O painel do Payload roda sob Cache Components,** o que a documentação do Payload diz "não garantir". A
   tela inicial carregou no build, mas login e edição só serão exercitados quando você criar o seu usuário;
   se algo estranho aparecer no painel, essa é a primeira suspeita.
5. **Autor provisório "Armadura Mental".** A decisão D7 pede o nome real do fundador. Basta trocar no painel
   (Autores) para que os 3 artigos se atualizem.
6. **O build depende do banco.** Sem `DATABASE_URL` na Vercel o build falha de propósito, com mensagem clara.

## 4. Sugestões de refatoração (não aplicadas)

- Trocar a busca "todos os artigos" (`listArticles` sem paginação) por consultas paginadas no banco quando
  passar de ~200 artigos.
- Gerar o `ArticleBody` a partir do conversor JSX oficial do Lexical se surgirem nós novos; hoje é um renderizador
  próprio (mais leve, zero JS no cliente).
- Testar o Payload no CI com o painel aberto (login real com usuário temporário criado só no banco descartável
  do CI).

## 5. O que fica com você

1. Criar a conta no **Neon** (neon.tech), criar o banco e copiar a URL "pooled".
2. Na **Vercel** (Settings → Environment Variables): `DATABASE_URL` (Neon) e `PAYLOAD_SECRET` (32+ caracteres
   aleatórios; comando no `.env.example`). Em Storage → Blob, criar um Blob store; ele gera o
   `BLOB_READ_WRITE_TOKEN` sozinho.
3. No primeiro acesso a `/admin`, criar o seu usuário. Depois, trocar o nome do autor provisório pelo seu.
4. Revisar os 3 artigos no painel antes de cada data.
5. No Instagram: o carrossel de 07/12 deve dizer **mediana** de 66 dias, não "média". Além disso, a frase "21
   dias veio de livros de autoajuda dos anos 1960" não está na lista de referências verificadas.
6. Ainda pendente da S0: repositório no GitHub + push, resultado do CI, importação na Vercel.
